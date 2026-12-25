// Supabase Edge Function: parse-syllabus
// Downloads a PDF from Storage ("syllabi" bucket), sends it to Gemini 2.0 Flash,
// and saves the structured Track 1 vs Track 2 breakdown into syllabus_uploads.
//
// Deploy:
//   supabase secrets set GEMINI_API_KEY=your_key
//   supabase functions deploy parse-syllabus

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const GEMINI_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

function toBase64(bytes: Uint8Array): string {
  let binary = ''
  const chunkSize = 0x8000
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize))
  }
  return btoa(binary)
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    const geminiApiKey = Deno.env.get('GEMINI_API_KEY')

    if (!supabaseUrl || !serviceRoleKey || !geminiApiKey) {
      return new Response(
        JSON.stringify({
          error: 'Missing SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, or GEMINI_API_KEY.',
        }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      )
    }

    const { upload_id, file_path, course_code } = await req.json()
    if (!file_path || typeof file_path !== 'string') {
      return new Response(
        JSON.stringify({ error: 'file_path is required.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      )
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey)

    const { data: fileBlob, error: downloadError } = await supabase.storage
      .from('syllabi')
      .download(file_path)

    if (downloadError || !fileBlob) {
      throw new Error(`Storage download failed: ${downloadError?.message || 'File not found'}`)
    }

    const base64Pdf = toBase64(new Uint8Array(await fileBlob.arrayBuffer()))

    const prompt = `
Extract the Nigerian engineering course outline from this PDF and map it against global standards (MIT/Stanford/modern industry).
${course_code ? `Hint — course code: ${course_code}` : ''}

Return ONLY valid JSON with this exact shape:
{
  "course_code": "string",
  "title": "string",
  "local_summary": "string (1-2 sentences)",
  "global_equivalent": "string (e.g. MIT 6.002 — Circuits and Electronics)",
  "alignment_score": 0,
  "topics": [
    {
      "title": "string",
      "track": "local | global | both",
      "global_resource_label": "string",
      "global_resource_url": "string"
    }
  ]
}
`.trim()

    const geminiRes = await fetch(`${GEMINI_URL}?key=${geminiApiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
              {
                inlineData: {
                  mimeType: 'application/pdf',
                  data: base64Pdf,
                },
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.1,
          responseMimeType: 'application/json',
        },
      }),
    })

    if (!geminiRes.ok) {
      const errText = await geminiRes.text()
      throw new Error(`Gemini API error (${geminiRes.status}): ${errText}`)
    }

    const geminiJson = await geminiRes.json()
    const rawText = geminiJson.candidates?.[0]?.content?.parts?.[0]?.text
    if (!rawText) {
      throw new Error('Gemini returned an empty response.')
    }

    const parsed = JSON.parse(rawText)

    if (upload_id) {
      await supabase
        .from('syllabus_uploads')
        .update({ status: 'parsed', parsed_json: parsed })
        .eq('id', upload_id)
    }

    return new Response(JSON.stringify({ ok: true, parsed }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Unexpected error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    )
  }
})
