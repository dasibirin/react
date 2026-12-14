import { useEffect, useState } from 'react';
import {
  fetchWorkshops,
  createWorkshop,
  deleteWorkshop,
  updateWorkshop
} from './services/workshopsApi';
import WorkshopForm from './components/WorkshopForm';
import WorkshopCard from './components/WorkshopCard';

export default function App() {
  const [workshops, setWorkshops] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // טעינה ראשונית – פעם אחת בלבד, כשהקומפוננטה עולה למסך
  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchWorkshops();
        setWorkshops(data);
      } catch (err) {
        setError(err.message || 'לא הצלחנו להתחבר לשרת');
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []); // [] קריטי – בלעדיו: לולאה אינסופית

  // POST – רץ רק בלחיצה, לכן לא ב-useEffect
  const handleAddWorkshop = async (newWorkshopData) => {
    try {
      setError(null);
      const saved = await createWorkshop(newWorkshopData);
      setWorkshops(prev => [saved, ...prev]);
    } catch (err) {
      setError(err.message);
    }
  };

  // PATCH – היפוך סטטוס הזמינות
  const handleToggleAvailability = async (workshop) => {
    try {
      setError(null);
      const updated = await updateWorkshop(workshop.id, {
        available: !workshop.available
      });
      setWorkshops(prev => prev.map(w => (w.id === workshop.id ? updated : w)));
    } catch (err) {
      setError(err.message);
    }
  };

  // DELETE
  const handleDeleteWorkshop = async (id) => {
    try {
      setError(null);
      await deleteWorkshop(id);
      setWorkshops(prev => prev.filter(w => w.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  // שלושת המצבים – לפי הסדר: קודם שגיאה, אחר כך טעינה, ורק בסוף נתונים
  if (error) {
    return (
      <div className="message error">
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>נסה שוב</button>
      </div>
    );
  }

  if (isLoading) {
    return <div className="message">טוען נתונים…</div>;
  }

  return (
    <main className="app">
      <h1>ניהול סדנאות</h1>
      <WorkshopForm onSubmit={handleAddWorkshop} />
      <p className="summary">
        סה״כ {workshops.length} סדנאות ·{' '}
        {workshops.filter(w => w.available).length} פנויות
      </p>
      <section className="list">
        {workshops.length === 0 ? (
          <p className="message">עדיין אין סדנאות. הוסיפי אחת למעלה.</p>
        ) : (
          workshops.map(w => (
            <WorkshopCard
              key={w.id}
              workshop={w}
              onToggle={handleToggleAvailability}
              onDelete={handleDeleteWorkshop}
            />
          ))
        )}
      </section>
    </main>
  );
}
