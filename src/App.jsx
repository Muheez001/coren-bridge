import { ArrowRight, BookOpen, Compass, FileUp } from 'lucide-react'

const tracks = [
  {
    icon: Compass,
    title: 'Curriculum & Gap Explorer',
    description:
      'Compare COREN course outlines directly against MIT/Stanford equivalents with clear alignment scores.',
  },
  {
    icon: BookOpen,
    title: 'Study Tracker & Drills',
    description:
      'Track exam-relevant topics, jump into curated global resources, and practice with quick topic drills.',
  },
  {
    icon: FileUp,
    title: 'Syllabus Parser',
    description:
      'Upload a departmental PDF and turn raw course outlines into a structured dual-track roadmap.',
  },
]

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <main className="mx-auto max-w-4xl px-6 py-20">
        <p className="text-sm font-medium tracking-wide text-emerald-400">
          coren-bridge
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Pass your local exams.
          <br />
          Build to global standards.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400">
          Bridging Nigerian engineering curricula with modern global equivalents
          — without running two disconnected study plans.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#tracks"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-emerald-400"
          >
            Explore MVP scope
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <section
          id="tracks"
          className="mt-16 grid gap-4 sm:grid-cols-3"
        >
          {tracks.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5"
            >
              <Icon className="h-5 w-5 text-emerald-400" />
              <h2 className="mt-4 text-sm font-semibold text-white">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {description}
              </p>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}
