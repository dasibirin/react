export const API_BASE_URL = 'http://localhost:3000/api/workshops';

/**
 * GET – שולח בקשה ריקה (רק כתובת) ומצפה לקבל מערך סדנאות ב-JSON.
 */
export async function fetchWorkshops() {
  const res = await fetch(API_BASE_URL);
  if (!res.ok) throw new Error(`שגיאת שרת (${res.status})`);
  return res.json();
}

/**
 * POST – שולח אובייקט סדנה חדשה כ-JSON.
 * מצפה לקבל את האובייקט שנשמר, כולל ה-id שהשרת הקצה.
 */
export async function createWorkshop(newWorkshop) {
  const res = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newWorkshop)
  });
  if (!res.ok) throw new Error(`שגיאה ביצירת סדנה (${res.status})`);
  return res.json();
}

/**
 * PATCH – שולח id בכתובת + רק השדות שיש לעדכן.
 * מצפה לקבל את הסדנה המעודכנת המלאה.
 */
export async function updateWorkshop(id, updatedFields) {
  const res = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedFields)
  });
  if (!res.ok) throw new Error(`שגיאה בעדכון הסדנה (${res.status})`);
  return res.json();
}

/**
 * DELETE – שולח id בכתובת. השרת מחזיר 204 (אין תוכן),
 * לכן אין צורך בקריאה ל-res.json().
 */
export async function deleteWorkshop(id) {
  const res = await fetch(`${API_BASE_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(`שגיאה במחיקת הסדנה (${res.status})`);
}
