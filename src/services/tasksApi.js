// ============================================================
// שכבת השירות (services) — כל התקשורת עם השרת עוברת דרך כאן
// הקומפוננטות לא יודעות על fetch / כתובות / JSON — הן רק קוראות לפונקציות.
// ============================================================

const BASE_URL = 'http://localhost:3000/api/tasks'

// בודק שהתגובה תקינה. fetch לא זורק שגיאה על 404/500 —
// חייבים לבדוק ידנית, אחרת .json() ייכשל בשקט.
async function ensureOk(response) {
  if (!response.ok) {
    let message = `שגיאת שרת (${response.status})`
    try {
      const body = await response.json()
      if (body?.error) message = body.error
    } catch {
      // אם הגוף אינו JSON — נשארים עם ההודעה הכללית
    }
    throw new Error(message)
  }
  return response
}

// GET — כל המשימות
export async function getTasks() {
  const response = await fetch(BASE_URL)
  await ensureOk(response)
  return response.json()
}

// POST — יצירת משימה חדשה
export async function createTask(title) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  })
  await ensureOk(response)
  return response.json()
}

// PATCH — עדכון שדות במשימה קיימת
export async function updateTask(id, patch) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch),
  })
  await ensureOk(response)
  return response.json()
}

// DELETE — מחיקה. השרת מחזיר 204 בלי גוף, לכן אין .json()
export async function deleteTask(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  })
  await ensureOk(response)
}
