import { useState } from 'react'

const UNIT_PRICE = 25 // מחיר ליחידה בשקלים

// קומפוננטה שמציגה מוצר עם כמות, ומחשבת את הסה"כ מתוך הכמות
export default function QuantityCounter() {
  const [quantity, setQuantity] = useState(1)

  // הסה"כ נגזר מהכמות — אין צורך ב-state נפרד
  const total = quantity * UNIT_PRICE

  // מונע ירידה מתחת ל-1
  const decrease = () => setQuantity((q) => Math.max(1, q - 1))

  return (
    <div className="counter">
      <h2>סט כוסות</h2>
      <p className="price">{UNIT_PRICE} ₪ ליחידה</p>

      <div className="controls">
        <button onClick={decrease} aria-label="הפחת כמות">−</button>
        <span className="quantity">{quantity}</span>
        <button onClick={() => setQuantity((q) => q + 1)} aria-label="הוסף כמות">+</button>
      </div>

      <p className="total">סה״כ: {total} ₪</p>
    </div>
  )
}
