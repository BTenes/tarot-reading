import { useState } from 'react'

const spreads = [
  {
    name: 'One Card Reading',
    description: 'Quick insight for your question.',
    icon: '🃏',
    value: 'single',
  },
  {
    name: 'Three Card Reading',
    description: 'Explore your past, present, and future.',
    icon: '🌙',
    value: 'three',
  },
  {
    name: 'Decision Reading',
    description: 'Explore different paths and possibilities.',
    icon: '✨',
    value: 'decision',
  },
]

function SpreadSelection({ initialSpread = '', onSelect }) {
  const [selectedSpread, setSelectedSpread] = useState(initialSpread || 'three')

  return (
    <section className="spread-page">
      <p className="step-kicker">Choose reading style</p>
      <h1>Choose your reading style</h1>

      <div className="spread-grid">
        {spreads.map((spread) => (
          <button
            className={`spread-card ${
              selectedSpread === spread.value ? 'is-selected' : ''
            }`}
            type="button"
            key={spread.value}
            onClick={() => setSelectedSpread(spread.value)}
          >
            <span className="spread-icon" aria-hidden="true">
              {spread.icon}
            </span>
            <strong>{spread.name}</strong>
            <span>{spread.description}</span>
          </button>
        ))}
      </div>

      <button
        className="primary-button"
        type="button"
        onClick={() => onSelect(selectedSpread)}
      >
        Continue
      </button>
    </section>
  )
}

export default SpreadSelection
