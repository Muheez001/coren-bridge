import { useEffect, useMemo, useState } from 'react'
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  FileUp,
  GraduationCap,
  Globe,
  Layers,
} from 'lucide-react'
import { COURSES, DEPARTMENTS, UNIVERSITY } from './data/lasu200l'
import { QUIZZES } from './data/quizzes'
import QuizPanel from './components/QuizPanel'
import SyllabusUpload from './components/SyllabusUpload'

const STORAGE_KEY = 'coren-bridge:progress:v1'

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export default function App() {
  const [selectedDept, setSelectedDept] = useState('ece')
  const [selectedCourseId, setSelectedCourseId] = useState('ece-201')
  const [activeTab, setActiveTab] = useState('topics')
  const [uploadOpen, setUploadOpen] = useState(false)
  const [progress, setProgress] = useState(loadProgress)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // ignore storage errors
    }
  }, [progress])

  const deptCourses = useMemo(
    () => COURSES.filter((c) => c.departments.includes(selectedDept)),
    [selectedDept],
  )

  const activeCourse =
    deptCourses.find((c) => c.id === selectedCourseId) || deptCourses[0]

  const toggleTopic = (topicId) => {
    setProgress((prev) => ({
      ...prev,
      [topicId]: !prev[topicId],
    }))
  }

  const allDeptTopics = deptCourses.flatMap((c) => c.topics)
  const completedCount = allDeptTopics.filter((t) => progress[t.id]).length
  const avgAlignment = deptCourses.length
    ? Math.round(
        deptCourses.reduce((sum, c) => sum + c.alignmentScore, 0) /
          deptCourses.length,
      )
    : 0

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* Header */}
        <header className="flex flex-col gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              coren-bridge
            </p>
            <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {UNIVERSITY.name}
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              {UNIVERSITY.faculty} &middot; {UNIVERSITY.level}L Semester{' '}
              {UNIVERSITY.semester} &middot; Local vs Global Gap Explorer
            </p>
          </div>

          <div className="flex gap-3">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-2.5">
              <div className="text-[11px] uppercase tracking-wider text-zinc-500">
                Avg Alignment
              </div>
              <div className="text-lg font-semibold text-emerald-400">
                {avgAlignment}%
              </div>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-2.5">
              <div className="text-[11px] uppercase tracking-wider text-zinc-500">
                Topics Done
              </div>
              <div className="text-lg font-semibold text-white">
                {completedCount}/{allDeptTopics.length}
              </div>
            </div>
            <button
              onClick={() => setUploadOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400"
            >
              <FileUp className="h-4 w-4" />
              Upload PDF
            </button>
          </div>
        </header>

        {/* Department Filter */}
        <div className="mt-6 flex flex-wrap gap-2">
          {DEPARTMENTS.map((dept) => {
            const active = dept.id === selectedDept
            return (
              <button
                key={dept.id}
                onClick={() => {
                  setSelectedDept(dept.id)
                  const first = COURSES.find((c) =>
                    c.departments.includes(dept.id),
                  )
                  if (first) setSelectedCourseId(first.id)
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'border-emerald-500/60 bg-emerald-500/10 text-emerald-300'
                    : 'border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                }`}
              >
                {dept.code}
              </button>
            )
          })}
        </div>

        {/* Main Grid */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Course List */}
          <aside className="space-y-2 lg:col-span-4">
            {deptCourses.map((course) => {
              const isSelected = course.id === activeCourse?.id
              const done = course.topics.filter((t) => progress[t.id]).length
              return (
                <button
                  key={course.id}
                  onClick={() => setSelectedCourseId(course.id)}
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    isSelected
                      ? 'border-emerald-500/50 bg-zinc-900'
                      : 'border-zinc-800/80 bg-zinc-900/40 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white">
                      {course.code}
                    </span>
                    <span className="rounded-md bg-zinc-800 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                      {course.alignmentScore}% match
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-zinc-400">
                    {course.title}
                  </p>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-zinc-500">
                    <span>{course.units} units</span>
                    <span>
                      {done}/{course.topics.length} topics
                    </span>
                  </div>
                </button>
              )
            })}
          </aside>

          {/* Active Course Detail */}
          {activeCourse && (
            <section className="lg:col-span-8">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <Layers className="h-3.5 w-3.5 text-emerald-400" />
                      <span>
                        {activeCourse.code} &middot; {activeCourse.units} units
                      </span>
                    </div>
                    <h2 className="mt-1 text-xl font-semibold text-white">
                      {activeCourse.title}
                    </h2>
                  </div>

                  <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
                    {activeCourse.alignmentScore}% Global Alignment
                  </div>
                </div>

                {/* Track 1 vs Track 2 Summary */}
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
                    <div className="flex items-center gap-2 text-xs font-medium text-emerald-400">
                      <GraduationCap className="h-4 w-4" />
                      Track 1 &middot; Local Exam Focus
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                      {activeCourse.localSummary}
                    </p>
                  </div>
                  <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-medium text-sky-400">
                        <Globe className="h-4 w-4" />
                        Track 2 &middot; Global Equivalent
                      </div>
                      <a
                        href={activeCourse.globalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] text-sky-300 hover:underline"
                      >
                        Open
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-white">
                      {activeCourse.globalEquivalent}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      {activeCourse.globalNote}
                    </p>
                  </div>
                </div>

                {/* Tabs */}
                <div className="mt-6 flex gap-2 border-b border-zinc-800 pb-3">
                  <button
                    onClick={() => setActiveTab('topics')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      activeTab === 'topics'
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    Topics &amp; Gap ({activeCourse.topics.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('quiz')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      activeTab === 'quiz'
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    Quick Drill ({(QUIZZES[activeCourse.id] || []).length})
                  </button>
                </div>

                {activeTab === 'quiz' ? (
                  <QuizPanel
                    key={activeCourse.id}
                    courseCode={activeCourse.code}
                    questions={QUIZZES[activeCourse.id] || []}
                  />
                ) : (
                <div className="mt-6">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Topic Breakdown &amp; Progress
                  </h3>
                  <div className="mt-3 space-y-2">
                    {activeCourse.topics.map((topic) => {
                      const done = Boolean(progress[topic.id])
                      return (
                        <div
                          key={topic.id}
                          className="flex items-start justify-between gap-3 rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-3.5"
                        >
                          <button
                            onClick={() => toggleTopic(topic.id)}
                            className="flex flex-1 items-start gap-3 text-left"
                          >
                            {done ? (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            ) : (
                              <Circle className="mt-0.5 h-4 w-4 shrink-0 text-zinc-600" />
                            )}
                            <div>
                              <p
                                className={`text-sm font-medium ${
                                  done
                                    ? 'text-zinc-500 line-through'
                                    : 'text-zinc-100'
                                }`}
                              >
                                {topic.title}
                              </p>
                              <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px]">
                                <span
                                  className={`rounded px-1.5 py-0.5 font-medium ${
                                    topic.track === 'global'
                                      ? 'bg-sky-500/15 text-sky-300'
                                      : topic.track === 'local'
                                        ? 'bg-amber-500/15 text-amber-300'
                                        : 'bg-emerald-500/15 text-emerald-300'
                                  }`}
                                >
                                  {topic.track === 'global'
                                    ? 'Global gap'
                                    : topic.track === 'local'
                                      ? 'Local exam'
                                      : 'Both tracks'}
                                </span>
                                {topic.resourceUrl && (
                                  <a
                                    href={topic.resourceUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="inline-flex items-center gap-1 text-zinc-400 hover:text-zinc-200"
                                  >
                                    {topic.resourceLabel}
                                    <ExternalLink className="h-3 w-3" />
                                  </a>
                                )}
                              </div>
                            </div>
                          </button>
                        </div>
                      )
                    })}
                  </div>
                </div>
                )}
              </div>
            </section>
          )}
        </div>
      </div>

      <SyllabusUpload open={uploadOpen} onClose={() => setUploadOpen(false)} />
    </div>
  )
}
