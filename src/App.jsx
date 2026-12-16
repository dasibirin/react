import { useState, useEffect } from 'react'
import Header from './components/Header'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import TaskSummary from './components/TaskSummary'
import { getTasks, createTask, updateTask, deleteTask } from './services/tasksApi'

const USER = {
  name: 'שם מלא 1',
  role: 'תפקיד 1',
}

// סדר הסטטוסים — משמש לקידום סטטוס בלחיצה
const STATUS_ORDER = ['ממתין', 'בתהליך', 'הושלם']

// מחזיר את הסטטוס הבא בתור (ומחזיר לראש בסוף המחזור)
function nextStatus(current) {
  const index = STATUS_ORDER.indexOf(current)
  return STATUS_ORDER[(index + 1) % STATUS_ORDER.length]
}

function App() {
  // שלושה מצבי UI: נתונים / טעינה / שגיאה
  const [tasks, setTasks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  // טעינה ראשונית — GET מהשרת. [] = רץ פעם אחת בלבד
  useEffect(() => {
    let cancelled = false

    async function load() {
      setIsLoading(true)
      setError(null)
      try {
        const data = await getTasks()
        if (!cancelled) setTasks(data)
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  // הוספה — קודם השרת, ורק אם הצליח מעדכנים את ה-State
  async function handleAdd(title) {
    try {
      const saved = await createTask(title)
      setTasks((prev) => [...prev, saved])
    } catch (err) {
      setError(err.message)
    }
  }

  // מחיקה — קודם השרת, ואז מסננים מהמערך המקומי
  async function handleDelete(id) {
    try {
      await deleteTask(id)
      setTasks((prev) => prev.filter((task) => task.id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  // קידום סטטוס — קודם השרת, ואז מכניסים את המשימה המעודכנת חזרה ל-State
  async function handleToggleStatus(id) {
    const current = tasks.find((task) => task.id === id)
    if (!current) return
    const next = nextStatus(current.status)

    try {
      const saved = await updateTask(id, { status: next })
      setTasks((prev) => prev.map((task) => (task.id === id ? saved : task)))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="container">
      <Header title="כותרת" userName={USER.name} userRole={USER.role} />

      <TaskForm onAdd={handleAdd} />

      {error && (
        <div className="error-box" role="alert">
          <p>{error}</p>
          <button type="button" onClick={() => window.location.reload()}>
            נסה שוב
          </button>
        </div>
      )}

      {isLoading ? (
        <p>טוען...</p>
      ) : (
        !error && (
          <>
            <TaskList
              tasks={tasks}
              onDelete={handleDelete}
              onToggleStatus={handleToggleStatus}
            />
            <TaskSummary tasks={tasks} />
          </>
        )
      )}
    </main>
  )
}

export default App
