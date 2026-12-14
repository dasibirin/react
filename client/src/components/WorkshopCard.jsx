export default function WorkshopCard({ workshop, onToggle, onDelete }) {
  // קומפוננטת תצוגה בלבד: לא מכירה fetch ולא את השרת – רק Props
  return (
    <article className={`card ${workshop.available ? 'available' : 'full'}`}>
      <header>
        <h2>{workshop.title}</h2>
        <span className="badge">{workshop.category}</span>
      </header>
      <p>{workshop.available ? 'פנויה' : 'מלאה'}</p>
      <footer>
        <button onClick={() => onToggle(workshop)}>
          {workshop.available ? 'סמן כמלאה' : 'סמן כפנויה'}
        </button>
        <button className="danger" onClick={() => onDelete(workshop.id)}>
          מחיקה
        </button>
      </footer>
    </article>
  );
}
