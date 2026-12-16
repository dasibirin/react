import { useState } from 'react'
import QuantityCounter from './QuantityCounter.jsx'

// רכיב ראשי לשיעור 3: תרגול useState, props ואירועים
export default function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')

  return (
    <div className="app">
      <h1>שיעור 3</h1>

      <section className="card">
        <QuantityCounter />
      </section>

      <section className="card">
        <h2>מונה</h2>
        <p>הערך הנוכחי: {count}</p>
        <button onClick={() => setCount(count + 1)}>הוסף 1</button>
        <button onClick={() => setCount(0)}>איפוס</button>
      </section>

      <section className="card">
        <h2>קלט</h2>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="הקלד טקסט"
        />
        <p>הקלדת: {name}</p>
      </section>
    </div>
  )
}
