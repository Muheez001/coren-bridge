import { useState } from 'react'
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react'

export default function QuizPanel({ courseCode, questions }) {
  const [answers, setAnswers] = useState({})

  if (!questions || questions.length === 0) {
    return (
      <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-950/50 p-6 text-center text-sm text-zinc-400">
        No drill questions yet for {courseCode}.
      </div>
    )
  }

  const answeredCount = Object.keys(answers).length
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.answer,
  ).length

  const selectOption = (qId, idx) => {
    setAnswers((prev) => (prev[qId] !== undefined ? prev : { ...prev, [qId]: idx }))
  }

  const reset = () => setAnswers({})

  return (
    <div className="mt-6 space-y-4">
      <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/60 px-4 py-3">
        <div className="text-xs text-zinc-400">
          Score:{' '}
          <span className="font-semibold text-white">
            {correctCount}/{questions.length}
          </span>{' '}
          <span className="text-zinc-500">
            ({answeredCount} answered)
          </span>
        </div>
        {answeredCount > 0 && (
          <button
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 px-2.5 py-1 text-xs font-medium text-zinc-300 transition hover:border-zinc-500 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Retry
          </button>
        )}
      </div>

      {questions.map((q, qIndex) => {
        const picked = answers[q.id]
        const isAnswered = picked !== undefined
        const isCorrect = picked === q.answer

        return (
          <div
            key={q.id}
            className="rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-4"
          >
            <p className="text-sm font-medium text-zinc-100">
              <span className="mr-2 text-zinc-500">{qIndex + 1}.</span>
              {q.question}
            </p>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {q.options.map((opt, idx) => {
                const chosen = picked === idx
                const right = idx === q.answer

                let style =
                  'border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-zinc-600'
                if (isAnswered) {
                  if (right) {
                    style =
                      'border-emerald-500/60 bg-emerald-500/10 text-emerald-200'
                  } else if (chosen) {
                    style = 'border-rose-500/60 bg-rose-500/10 text-rose-200'
                  } else {
                    style =
                      'border-zinc-800/60 bg-zinc-900/30 text-zinc-500'
                  }
                }

                return (
                  <button
                    key={opt}
                    disabled={isAnswered}
                    onClick={() => selectOption(q.id, idx)}
                    className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition ${style}`}
                  >
                    <span>{opt}</span>
                    {isAnswered && right && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    )}
                    {isAnswered && chosen && !right && (
                      <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                    )}
                  </button>
                )
              })}
            </div>

            {isAnswered && (
              <p
                className={`mt-3 rounded-lg border px-3 py-2 text-xs leading-relaxed ${
                  isCorrect
                    ? 'border-emerald-500/20 bg-emerald-500/5 text-emerald-200'
                    : 'border-rose-500/20 bg-rose-500/5 text-rose-200'
                }`}
              >
                <span className="font-semibold">
                  {isCorrect ? 'Correct — ' : 'Not quite — '}
                </span>
                {q.explanation}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}
