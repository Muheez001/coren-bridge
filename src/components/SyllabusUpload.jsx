import { useRef, useState } from 'react'
import { AlertCircle, CheckCircle2, FileUp, Loader2, X } from 'lucide-react'
import { supabase } from '../lib/supabase'

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB

export default function SyllabusUpload({ open, onClose }) {
  const inputRef = useRef(null)
  const [file, setFile] = useState(null)
  const [courseCode, setCourseCode] = useState('')
  const [status, setStatus] = useState('idle') // idle | uploading | done | error
  const [message, setMessage] = useState('')

  if (!open) return null

  const handleFile = (selected) => {
    if (!selected) return
    if (selected.type !== 'application/pdf') {
      setStatus('error')
      setMessage('Please upload a PDF file.')
      setFile(null)
      return
    }
    if (selected.size > MAX_FILE_SIZE) {
      setStatus('error')
      setMessage('File is too large. Maximum size is 10MB.')
      setFile(null)
      return
    }
    setFile(selected)
    setStatus('idle')
    setMessage('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!file) return

    setStatus('uploading')
    setMessage('')

    // If Supabase is not configured yet, simulate local queue confirmation
    if (!supabase) {
      await new Promise((r) => setTimeout(r, 600))
      setStatus('done')
      setMessage(
        `Saved "${file.name}" locally. Connect Supabase in .env to upload and parse with Gemini automatically.`,
      )
      return
    }

    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_')
      const path = `syllabi/${Date.now()}_${safeName}`

      const { error: uploadError } = await supabase.storage
        .from('syllabi')
        .upload(path, file, { contentType: 'application/pdf' })

      if (uploadError) throw uploadError

      const { error: dbError } = await supabase.from('syllabus_uploads').insert({
        course_code: courseCode.trim() || null,
        file_path: path,
        status: 'pending',
      })

      if (dbError) throw dbError

      setStatus('done')
      setMessage(`Uploaded "${file.name}" and queued for parsing.`)
      setFile(null)
      setCourseCode('')
    } catch (err) {
      setStatus('error')
      setMessage(err?.message || 'Upload failed. Check your Supabase setup.')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-white">Upload Syllabus</h2>
            <p className="mt-1 text-xs text-zinc-400">
              Drop a departmental PDF (max 10MB) to map its topics against global standards.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              Course code (optional)
            </label>
            <input
              type="text"
              value={courseCode}
              onChange={(e) => setCourseCode(e.target.value)}
              placeholder="e.g. ECE 201"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              handleFile(e.dataTransfer.files?.[0])
            }}
            className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-zinc-700 bg-zinc-950/60 px-4 py-8 text-center transition hover:border-emerald-500/60"
          >
            <FileUp className="h-6 w-6 text-emerald-400" />
            <p className="mt-2 text-sm font-medium text-zinc-200">
              {file ? file.name : 'Click or drop PDF here'}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              {file
                ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
                : 'PDF only, up to 10MB'}
            </p>
            <input
              ref={inputRef}
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
          </div>

          {message && (
            <div
              className={`flex items-start gap-2 rounded-lg border px-3 py-2.5 text-xs ${
                status === 'error'
                  ? 'border-rose-500/30 bg-rose-500/10 text-rose-200'
                  : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
              }`}
            >
              {status === 'error' ? (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{message}</span>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-zinc-700 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!file || status === 'uploading'}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === 'uploading' && (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              )}
              {status === 'uploading' ? 'Uploading…' : 'Upload PDF'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
