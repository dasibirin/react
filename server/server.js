const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware ---
app.use(cors());          // פותח את הדלת ל-React שרץ על פורט אחר
app.use(express.json());  // מאפשר קריאת JSON מה-body (חובה ל-POST/PATCH)

// --- "מסד נתונים" בזיכרון (בפרויקט אמיתי: MongoDB / SQL) ---
let workshops = [
  { id: 1, title: 'סדנה לדוגמה 1', category: 'קטגוריה 1', available: true },
  { id: 2, title: 'סדנה לדוגמה 2', category: 'קטגוריה 2', available: false }
];
let nextId = 3;

// --- GET: שליפת כל הסדנאות ---
app.get('/api/workshops', (req, res) => {
  res.json(workshops);
});

// --- POST: יצירת סדנה חדשה ---
app.post('/api/workshops', (req, res) => {
  const { title, category } = req.body || {};
  if (!title) {
    // שגיאה מובנית: סטטוס + הודעה, כדי שהלקוח יראה res.ok === false
    return res.status(400).json({ error: 'חסר שדה title' });
  }

  const newWorkshop = {
    id: nextId++,
    title,
    category: category || 'קטגוריה כללית',
    available: true
  };
  workshops = [newWorkshop, ...workshops];
  res.status(201).json(newWorkshop); // 201 = נוצר
});

// --- PATCH: עדכון חלקי ---
app.patch('/api/workshops/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = workshops.findIndex(w => w.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'הסדנה לא נמצאה' });
  }

  // ממזגים רק את השדות שהגיעו, ולא דורסים את השאר
  workshops[index] = { ...workshops[index], ...req.body, id };
  res.json(workshops[index]);
});

// --- DELETE: מחיקה ---
app.delete('/api/workshops/:id', (req, res) => {
  const id = Number(req.params.id);
  const before = workshops.length;
  workshops = workshops.filter(w => w.id !== id);

  if (workshops.length === before) {
    return res.status(404).json({ error: 'הסדנה לא נמצאה' });
  }
  res.status(204).end(); // 204 = נמחק, אין תוכן להחזיר
});

app.listen(PORT, () => {
  console.log(`שרת פעיל על http://localhost:${PORT}`);
});
