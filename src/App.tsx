import { useEffect, useState, type CSSProperties } from 'react'
import {
  courses,
  formatDay,
  formatMinutes,
  getCourse,
  getStudyDays,
  startDate,
  studyTasks,
  type Course,
  type StudyTask,
} from './data'
import './App.css'

type View = 'today' | 'plan' | 'courses'

const storageKey = 'finals-study-planner.completed.v1'
const themeStorageKey = 'finals-study-planner.theme.v1'
const studyDays = getStudyDays()

type Theme = 'light' | 'dark'

function getNewYorkDate() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((item) => item.type === type)?.value ?? ''
  return `${part('year')}-${part('month')}-${part('day')}`
}

function getDefaultStudyDate(date: string) {
  return date < studyDays[0] ? studyDays[0] : date > studyDays[studyDays.length - 1] ? studyDays[studyDays.length - 1] : date
}

function isDayComplete(date: string, completed: string[]) {
  const tasks = studyTasks.filter((task) => task.date === date)
  return tasks.length > 0 && tasks.every((task) => completed.includes(task.id))
}

function getDaySummary(tasks: StudyTask[]) {
  if (!tasks.length) return 'Take a breather, catch up, or revisit a topic that needs more time.'

  const courseFocus = [...new Set(tasks.map((task) => getCourse(task.courseId).shortName))]
  const topics = [...new Set(tasks.map((task) => task.topicTitle))]
  const topicFocus = topics.slice(0, 3).join(', ')
  const additionalTopics = topics.length - 3
  const sessionTypes = [...new Set(tasks.map((task) => task.kind === 'review' ? 'review' : 'practice'))]
  const sessions = sessionTypes.length === 2 ? 'Review and practice' : `${sessionTypes[0][0].toUpperCase()}${sessionTypes[0].slice(1)}`
  const coursesInFocus = courseFocus.length > 1
    ? `${courseFocus.slice(0, -1).join(', ')} and ${courseFocus[courseFocus.length - 1]}`
    : courseFocus[0]

  return `${coursesInFocus}: focus on ${topicFocus}${additionalTopics > 0 ? `, and ${additionalTopics} more topic${additionalTopics === 1 ? '' : 's'}` : ''}. ${sessions} sessions are planned.`
}

function readProgress() {
  try {
    const saved = localStorage.getItem(storageKey)
    if (!saved) return { completed: [] as string[], error: '' }
    const parsed: unknown = JSON.parse(saved)
    if (!Array.isArray(parsed) || !parsed.every((item) => typeof item === 'string')) {
      return { completed: [] as string[], error: 'Saved progress could not be read. Your checklist has been reset.' }
    }
    return { completed: parsed, error: '' }
  } catch {
    return { completed: [] as string[], error: 'Progress could not be loaded from this browser.' }
  }
}

function readTheme(): { theme: Theme; error: string } {
  try {
    const saved = localStorage.getItem(themeStorageKey)
    if (!saved) return { theme: 'light' as Theme, error: '' }
    if (saved === 'light' || saved === 'dark') return { theme: saved, error: '' }
    return { theme: 'light' as Theme, error: 'Saved appearance could not be read. Light mode is active.' }
  } catch {
    return { theme: 'light' as Theme, error: 'Appearance preference could not be loaded from this browser.' }
  }
}

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  }

  if (name === 'home') {
    return <svg {...common}><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></svg>
  }
  if (name === 'calendar') {
    return <svg {...common}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></svg>
  }
  if (name === 'book') {
    return <svg {...common}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z" /><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8M8 10h6" /></svg>
  }
  if (name === 'arrow') {
    return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  }
  if (name === 'check') {
    return <svg {...common}><path d="m5 12 4 4L19 6" /></svg>
  }
  if (name === 'clock') {
    return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
  }
  if (name === 'external') {
    return <svg {...common}><path d="M14 4h6v6M20 4l-9 9" /><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" /></svg>
  }
  if (name === 'moon') {
    return <svg {...common}><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" /></svg>
  }
  if (name === 'sun') {
    return <svg {...common}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
  }
  return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 8v4M12 16h.01" /></svg>
}

function App() {
  const [initialProgress] = useState(readProgress)
  const [initialTheme] = useState(readTheme)
  const [nyToday, setNyToday] = useState(getNewYorkDate)
  const [completed, setCompleted] = useState<string[]>(initialProgress.completed)
  const [storageMessage, setStorageMessage] = useState(initialProgress.error || initialTheme.error)
  const [theme, setTheme] = useState<Theme>(initialTheme.theme)
  const [view, setView] = useState<View>('today')
  const [selectedDate, setSelectedDate] = useState(() => getDefaultStudyDate(nyToday))
  const [week, setWeek] = useState(() => Math.floor(studyDays.indexOf(getDefaultStudyDate(nyToday)) / 7))
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0].id)
  const [courseFilter, setCourseFilter] = useState('all')

  useEffect(() => {
    const refreshToday = () => {
      const nextToday = getNewYorkDate()
      if (nyToday === nextToday) return
      const nextDate = getDefaultStudyDate(nextToday)
      setNyToday(nextToday)
      setSelectedDate(nextDate)
      setWeek(Math.floor(studyDays.indexOf(nextDate) / 7))
    }

    const interval = window.setInterval(refreshToday, 30_000)
    window.addEventListener('focus', refreshToday)
    document.addEventListener('visibilitychange', refreshToday)
    return () => {
      window.clearInterval(interval)
      window.removeEventListener('focus', refreshToday)
      document.removeEventListener('visibilitychange', refreshToday)
    }
  }, [nyToday])

  const visibleDays = studyDays.slice(week * 7, week * 7 + 7)
  const completedCount = completed.filter((id) => studyTasks.some((task) => task.id === id)).length
  const overallProgress = studyTasks.length ? Math.round((completedCount / studyTasks.length) * 100) : 0
  const selectedCourse = getCourse(selectedCourseId)
  const selectedDayTasks = studyTasks.filter((task) => task.date === selectedDate)
  const dayTasks = selectedDayTasks
    .filter((task) => courseFilter === 'all' || task.courseId === courseFilter)
    .sort((a, b) => courses.findIndex((course) => course.id === a.courseId) - courses.findIndex((course) => course.id === b.courseId))

  const toggleTask = (taskId: string) => {
    const next = completed.includes(taskId)
      ? completed.filter((id) => id !== taskId)
      : [...completed, taskId]
    setCompleted(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setStorageMessage('')
    } catch {
      setStorageMessage('Progress is updated on screen but could not be saved in this browser.')
    }
  }

  const moveWeek = (offset: number) => {
    const maxWeek = Math.floor((studyDays.length - 1) / 7)
    const nextWeek = Math.min(maxWeek, Math.max(0, week + offset))
    setWeek(nextWeek)
    setSelectedDate(studyDays[nextWeek * 7])
  }

  const openCourse = (courseId: string) => {
    setSelectedCourseId(courseId)
    setView('courses')
  }

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(nextTheme)
    try {
      localStorage.setItem(themeStorageKey, nextTheme)
      setStorageMessage('')
    } catch {
      setStorageMessage('Appearance changed for this session but could not be saved in this browser.')
    }
  }

  return (
    <div className="app-shell" data-theme={theme}>
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="Study desk home" onClick={(event) => { event.preventDefault(); setView('today') }}>
          <span className="brand-mark"><span /><span /><span /></span>
          <span className="brand-name">study<span>desk</span></span>
        </a>

        <div className="sidebar-label">YOUR SPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <NavButton active={view === 'today'} icon="home" label="Overview" onClick={() => setView('today')} />
          <NavButton active={view === 'plan'} icon="calendar" label="Study plan" onClick={() => setView('plan')} />
          <NavButton active={view === 'courses'} icon="book" label="Course topics" onClick={() => setView('courses')} />
        </nav>

        <div className="sidebar-divider" />
        <div className="sidebar-label">YOUR FINALS</div>
        <div className="sidebar-courses">
          {courses.map((course) => (
            <button
              className={`sidebar-course ${view === 'courses' && selectedCourseId === course.id ? 'selected' : ''}`}
              key={course.id}
              onClick={() => openCourse(course.id)}
            >
              <span className="course-dot" style={{ backgroundColor: course.accent }} />
              <span>{course.code}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-spacer" />
        <div className="sidebar-note">
          <div className="note-icon"><Icon name="check" size={16} /></div>
          <p>Small sessions add up.</p>
          <span>Check off each review and practice block as you go.</span>
        </div>
        <div className="sidebar-footer">FINALS · FALL 2026</div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><span>Fall 2026</span><span className="breadcrumb-slash">/</span><strong>{viewLabel(view)}</strong></div>
          <div className="topbar-right">
            <span className="today-pill"><span className="live-dot" /> Finals prep</span>
            <button className="theme-toggle" type="button" onClick={toggleTheme} aria-pressed={theme === 'dark'}>
              <Icon name={theme === 'light' ? 'moon' : 'sun'} size={15} />
              <span>{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
            </button>
            <div className="avatar" aria-label="Your study space">V</div>
          </div>
        </header>

        {storageMessage && <div className="storage-message" role="status">{storageMessage}</div>}

        {view === 'courses' ? (
          <CoursesPage
            selectedCourse={selectedCourse}
            selectedCourseId={selectedCourseId}
            setSelectedCourseId={setSelectedCourseId}
            completed={completed}
            onToggleTask={toggleTask}
            onOpenPlan={() => setView('plan')}
          />
        ) : (
          <>
            <section className="page-heading">
              <div>
                <p className="eyebrow">{view === 'today' ? formatDay(nyToday, { weekday: 'long', month: 'long', day: 'numeric' }).toUpperCase() : 'DECEMBER 1 — 16, 2026'}</p>
                <h1>{view === 'today' ? 'Your finals, in focus.' : 'The study plan.'}</h1>
                <p className="page-subtitle">
                  {view === 'today'
                    ? 'A thoughtful plan for the final stretch. One session at a time.'
                    : 'Review your notes, practice what you’ve reviewed, and keep moving forward.'}
                </p>
              </div>
              <button className="date-jump" onClick={() => { setSelectedDate(startDate); setWeek(0) }}>
                <Icon name="calendar" size={16} />
                <span>Dec 1 – 17</span>
              </button>
            </section>

            {view === 'today' && (
              <>
                <section className="overview-hero">
                  <div className="hero-copy">
                    <span className="hero-kicker">YOUR FINALS SPRINT</span>
                    <span className="hero-day-date">{formatDay(selectedDate, { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                    <h2>Steady progress.<br /><em>Strong finish.</em></h2>
                    <p>{getDaySummary(selectedDayTasks)}</p>
                    <button className="hero-button" onClick={() => setView('plan')}>
                      Open study plan <Icon name="arrow" size={16} />
                    </button>
                  </div>
                  <div className="hero-progress">
                    <ProgressRing value={overallProgress} />
                    <div className="progress-caption">OVERALL PROGRESS</div>
                    <div className="progress-detail">{completedCount} of {studyTasks.length} blocks complete</div>
                    <div className="hero-sparkle sparkle-one">✳</div>
                    <div className="hero-sparkle sparkle-two">✳</div>
                  </div>
                </section>

                <section className="section-block exam-section">
                  <SectionHeading eyebrow="ON THE HORIZON" title="Exam schedule" />
                  <div className="exam-grid">
                    {courses.map((course) => <ExamCard key={course.id} course={course} onClick={() => openCourse(course.id)} />)}
                  </div>
                </section>
              </>
            )}

            <section className="section-block planner-section">
              <div className="planner-heading">
                <SectionHeading
                  eyebrow={view === 'today' ? 'YOUR NEXT STEPS' : 'YOUR CALENDAR'}
                  title={view === 'today' ? 'Today’s study plan' : 'Daily study plan'}
                />
                <div className="planner-controls">
                  <select
                    className="course-select"
                    aria-label="Filter tasks by course"
                    value={courseFilter}
                    onChange={(event) => setCourseFilter(event.target.value)}
                  >
                    <option value="all">All courses</option>
                    {courses.map((course) => <option key={course.id} value={course.id}>{course.code}</option>)}
                  </select>
                  <div className="week-controls">
                    <button aria-label="Previous week" disabled={week === 0} onClick={() => moveWeek(-1)}>‹</button>
                    <button aria-label="Next week" disabled={week >= 2} onClick={() => moveWeek(1)}>›</button>
                  </div>
                </div>
              </div>

              <div className="day-strip" aria-label="Choose a study day">
                {visibleDays.map((date) => (
                  <button
                    className={`day-button ${selectedDate === date ? 'active' : ''} ${date === nyToday ? 'day-today' : ''}`}
                    key={date}
                    aria-pressed={selectedDate === date}
                    aria-label={`${formatDay(date, { weekday: 'long', month: 'long', day: 'numeric' })}${isDayComplete(date, completed) ? ', all tasks complete' : ''}`}
                    onClick={() => setSelectedDate(date)}
                  >
                    <span className="day-name">{formatDay(date, { weekday: 'short' })}</span>
                    <span className="day-number">{formatDay(date, { day: 'numeric' })}</span>
                    <span className={`day-indicator ${isDayComplete(date, completed) ? 'complete' : ''}`}>
                      {isDayComplete(date, completed) ? <Icon name="check" size={13} /> : studyTasks.some((task) => task.date === date) ? <i /> : null}
                    </span>
                  </button>
                ))}
              </div>

              <div className="selected-day-header">
                <div>
                  <h3>{selectedDate === nyToday ? 'Today' : formatDay(selectedDate, { weekday: 'long', month: 'long', day: 'numeric' })}</h3>
                  <p>{dayTasks.length ? `${dayTasks.length} study blocks · ${formatMinutes(dayTasks.reduce((sum, task) => sum + task.duration, 0))} planned` : 'A little room to catch up or take a breather.'}</p>
                </div>
                <span className="selected-date-tag">{formatDay(selectedDate, { month: 'short', day: 'numeric' })}</span>
              </div>

              {dayTasks.length ? (
                <div className="task-list">
                  {dayTasks.map((task) => (
                    <TaskRow
                      key={task.id}
                      task={task}
                      course={getCourse(task.courseId)}
                      completed={completed.includes(task.id)}
                      onToggle={() => toggleTask(task.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-day">
                  <div className="empty-icon"><Icon name="check" size={20} /></div>
                  <div><strong>No blocks planned for this day</strong><span>Use this space to rest, catch up, or revisit a tricky topic.</span></div>
                </div>
              )}
            </section>

            {view === 'today' && (
              <section className="section-block courses-section">
                <div className="planner-heading">
                  <SectionHeading eyebrow="YOUR COURSE LOAD" title="Four courses. One clear plan." />
                  <button className="text-button" onClick={() => setView('courses')}>Browse topics <Icon name="arrow" size={15} /></button>
                </div>
                <div className="course-grid">
                  {courses.map((course) => <CourseCard key={course.id} course={course} completed={completed} onClick={() => openCourse(course.id)} />)}
                </div>
              </section>
            )}
          </>
        )}

        <footer className="page-footer">
          <span>Built for your Fall 2026 finals</span>
          <span>Progress is stored locally in this browser</span>
        </footer>
      </main>
    </div>
  )
}

function viewLabel(view: View) {
  if (view === 'plan') return 'Study plan'
  if (view === 'courses') return 'Course topics'
  return 'Overview'
}

function NavButton({ active, icon, label, onClick }: { active: boolean; icon: string; label: string; onClick: () => void }) {
  return (
    <button className={`nav-button ${active ? 'active' : ''}`} aria-label={label} onClick={onClick}>
      <Icon name={icon} size={18} />
      <span>{label}</span>
      {active && <span className="nav-active-mark" />}
    </button>
  )
}

function ProgressRing({ value }: { value: number }) {
  return (
    <div className="progress-ring" style={{ '--progress': `${value * 3.6}deg` } as CSSProperties} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={`${value}% of study blocks completed`}>
      <div className="progress-ring-inner"><strong>{value}<small>%</small></strong><span>complete</span></div>
    </div>
  )
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
}

function ExamCard({ course, onClick }: { course: Course; onClick: () => void }) {
  return (
    <button className="exam-card" onClick={onClick}>
      <div className="exam-card-top">
        <span className="course-initial">{course.code.split(' ')[0]}</span>
        <span className="exam-chevron"><Icon name="arrow" size={15} /></span>
      </div>
      <span className="exam-course-code"><i className="course-dot" style={{ backgroundColor: course.accent }} />{course.code}</span>
      <strong>{course.name}</strong>
      <div className="exam-card-bottom">
        <span>{formatDay(course.examDate, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
        <span className="exam-time"><Icon name="clock" size={13} />{course.examTime}</span>
      </div>
    </button>
  )
}

function TaskRow({ task, course, completed, onToggle }: { task: StudyTask; course: Course; completed: boolean; onToggle: () => void }) {
  return (
    <div className={`task-row ${completed ? 'completed' : ''}`}>
      <button
        className={`task-check ${completed ? 'checked' : ''}`}
        aria-label={`${completed ? 'Mark incomplete' : 'Mark complete'}: ${task.topicTitle} ${task.kind}`}
        aria-pressed={completed}
        onClick={onToggle}
      >
        {completed && <Icon name="check" size={15} />}
      </button>
      <div className="task-type-icon">
        <Icon name={task.kind === 'review' ? 'book' : 'check'} size={16} />
      </div>
      <div className="task-copy">
        <div className="task-title-line"><strong>{task.kind === 'review' ? 'Review notes' : 'Practice & recall'}</strong><span className="task-duration"><Icon name="clock" size={12} />{task.duration} min</span></div>
        <span className="task-topic"><b>{course.code}</b><span>·</span>{task.topicTitle}</span>
      </div>
      <a className="task-resource" href={`/${task.source.split('/').map(encodeURIComponent).join('/')}`} target="_blank" rel="noreferrer" aria-label={`Open notes for ${task.topicTitle}`} title="Open lecture notes">
        <Icon name="external" size={16} />
      </a>
    </div>
  )
}

function CourseCard({ course, completed, onClick }: { course: Course; completed: string[]; onClick: () => void }) {
  const total = studyTasks.filter((task) => task.courseId === course.id).length
  const done = studyTasks.filter((task) => task.courseId === course.id && completed.includes(task.id)).length
  const progress = total ? Math.round((done / total) * 100) : 0

  return (
    <button className="course-card" onClick={onClick}>
      <div className="course-card-head">
        <span className="course-initial">{course.code.split(' ')[0]}</span>
        <span className="course-card-arrow"><Icon name="arrow" size={15} /></span>
      </div>
      <span className="course-card-code"><i className="course-dot" style={{ backgroundColor: course.accent }} />{course.code}</span>
      <strong>{course.name}</strong>
      <span className="course-card-coverage">{course.coverageLabel}</span>
      <div className="course-progress-line"><span><i style={{ width: `${progress}%` }} /></span><b>{progress}%</b></div>
      <span className="course-card-meta">{course.topics.length} topics <span>·</span> {done}/{total} blocks done</span>
    </button>
  )
}

function CoursesPage({
  selectedCourse,
  selectedCourseId,
  setSelectedCourseId,
  completed,
  onToggleTask,
  onOpenPlan,
}: {
  selectedCourse: Course
  selectedCourseId: string
  setSelectedCourseId: (courseId: string) => void
  completed: string[]
  onToggleTask: (taskId: string) => void
  onOpenPlan: () => void
}) {
  const total = studyTasks.filter((task) => task.courseId === selectedCourse.id).length
  const done = studyTasks.filter((task) => task.courseId === selectedCourse.id && completed.includes(task.id)).length
  const progress = total ? Math.round((done / total) * 100) : 0

  return (
    <div className="courses-page">
      <section className="page-heading">
        <div>
          <p className="eyebrow">LECTURE LIBRARY</p>
          <h1>Know what to cover.</h1>
          <p className="page-subtitle">Topics are mapped from your lecture slides and grouped by exam coverage.</p>
        </div>
        <button className="date-jump" onClick={onOpenPlan}><Icon name="calendar" size={16} /><span>View study plan</span></button>
      </section>

      <div className="course-tabs" role="tablist" aria-label="Select a course">
        {courses.map((course) => (
          <button
            key={course.id}
            className={`course-tab ${course.id === selectedCourseId ? 'active' : ''}`}
            onClick={() => setSelectedCourseId(course.id)}
            role="tab"
            aria-selected={course.id === selectedCourseId}
          >
            <span className="course-dot" style={{ backgroundColor: course.accent }} />{course.code}
          </button>
        ))}
      </div>

      <section className="course-detail-card">
        <div className="course-detail-top">
          <span className="course-initial large">{selectedCourse.code.split(' ')[0]}</span>
          <div className="course-detail-copy">
            <span className="course-card-code">{selectedCourse.code}</span>
            <h2>{selectedCourse.name}</h2>
            <p>{selectedCourse.coverageLabel}</p>
          </div>
          <div className="course-detail-progress"><ProgressRing value={progress} /><span>{done}/{total} study blocks</span></div>
        </div>
        <div className="coverage-note">
          <Icon name="info" size={17} />
          <span>{coverageDescription(selectedCourse)}</span>
        </div>
      </section>

      <section className="topic-list-section">
        <div className="topic-list-heading"><div><span className="eyebrow">TOPIC CHECKLIST</span><h2>{selectedCourse.topics.length} topics to work through</h2></div><span className="topic-count">{done} / {total} blocks complete</span></div>
        <div className="topic-list">
          {selectedCourse.topics.map((topic, index) => {
            const topicTasks = studyTasks.filter((task) => task.courseId === selectedCourse.id && task.topicId === topic.id)
            const reviewTask = topicTasks.find((task) => task.kind === 'review')!
            const practiceTask = topicTasks.find((task) => task.kind === 'practice')!
            const reviewDone = completed.includes(reviewTask.id)
            const practiceDone = completed.includes(practiceTask.id)

            return (
              <div className="topic-row" key={topic.id}>
                <span className="topic-index">{String(index + 1).padStart(2, '0')}</span>
                <div className="topic-content">
                  <strong>{topic.title}</strong>
                  <span className="topic-subline">{coverageLabel(topic.coverage)}<span>·</span>Review {formatDay(reviewTask.date, { month: 'short', day: 'numeric' })}<span>·</span>Practice {formatDay(practiceTask.date, { month: 'short', day: 'numeric' })}</span>
                </div>
                <div className="topic-actions">
                  <button className={`topic-status ${reviewDone ? 'done' : ''}`} onClick={() => onToggleTask(reviewTask.id)} aria-pressed={reviewDone}>{reviewDone ? 'Reviewed' : 'Review'}</button>
                  <button className={`topic-status ${practiceDone ? 'done' : ''}`} onClick={() => onToggleTask(practiceTask.id)} aria-pressed={practiceDone}>{practiceDone ? 'Practiced' : 'Practice'}</button>
                </div>
                <a className="topic-link" href={`/${topic.source.split('/').map(encodeURIComponent).join('/')}`} target="_blank" rel="noreferrer" aria-label={`Open slide for ${topic.title}`}><Icon name="external" size={16} /></a>
              </div>
            )
          })}
        </div>
        <p className="topic-footnote">Each topic has one notes-review block and one practice/active-recall block in your plan. Open the slide icon to view the source lecture.</p>
      </section>
    </div>
  )
}

function coverageLabel(coverage: Course['topics'][number]['coverage']) {
  if (coverage === 'before') return 'Before midterm'
  if (coverage === 'after') return 'After midterm'
  return 'Included on final'
}

function coverageDescription(course: Course) {
  if (course.id === 'stat417') return 'Only topics after the midterm cutoff are included here, beginning with distribution-free methods.'
  if (course.id === 'ma425') return 'This final covers lectures 6 through 12, as specified.'
  return 'Post-midterm work for both cumulative courses is scheduled first. Pre-midterm review begins only after both courses’ post-midterm blocks are complete.'
}

export default App
