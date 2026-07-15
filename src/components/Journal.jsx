const spreadNames = {
  single: 'One Card Reading',
  three: 'Three Card Reading',
  decision: 'Decision Reading',
}

function formatReadingDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date))
}

function Journal({ readings, onStartReading, onViewReading }) {
  const orderedReadings = [...readings].reverse()

  return (
    <section className="journal-page">
      <header className="journal-header">
        <p className="step-kicker">Tarot Journal</p>
        <h1>My Readings</h1>
      </header>

      {orderedReadings.length === 0 ? (
        <div className="journal-empty">
          <h2>No readings yet.</h2>
          <p>Start your first tarot journey.</p>
          <button className="primary-button" type="button" onClick={onStartReading}>
            Start Reading
          </button>
        </div>
      ) : (
        <div className="journal-grid">
          {orderedReadings.map((reading) => (
            <article className="journal-card" key={reading.id}>
              <time dateTime={reading.date}>{formatReadingDate(reading.date)}</time>

              <div className="journal-field">
                <span>Question</span>
                <p>"{reading.question}"</p>
              </div>

              <div className="journal-field">
                <span>Topic</span>
                <p>{reading.topic}</p>
              </div>

              <div className="journal-field">
                <span>Spread</span>
                <p>{spreadNames[reading.spread] ?? reading.spread}</p>
              </div>

              <div className="journal-field">
                <span>Cards</span>
                <ul>
                  {reading.cards.map((card) => (
                    <li key={`${reading.id}-${card.name}`}>{card.name}</li>
                  ))}
                </ul>
              </div>

              <button
                className="secondary-button"
                type="button"
                onClick={() => onViewReading(reading)}
              >
                View Reading
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Journal
