import { useState } from 'react';

export default function WorkshopForm({ onSubmit }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); // לא לאפשר לדפדפן לרענן את העמוד
    if (!title.trim()) return;

    setIsSubmitting(true);
    try {
      await onSubmit({ title: title.trim(), category: category.trim() });
      // איפוס רק אחרי שהשרת אישר – אם נכשל, הטופס נשאר עם הנתונים
      setTitle('');
      setCategory('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="כותרת הסדנה"
        disabled={isSubmitting}
      />
      <input
        value={category}
        onChange={e => setCategory(e.target.value)}
        placeholder="קטגוריה"
        disabled={isSubmitting}
      />
      <button type="submit" disabled={isSubmitting || !title.trim()}>
        {isSubmitting ? 'שולח…' : 'הוספה'}
      </button>
    </form>
  );
}
