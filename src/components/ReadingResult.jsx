import { buildReadingSummary } from '../utils/readingSummary'

const spreadLabels = {
  single: ['Your Card'],
  three: ['Past', 'Present', 'Future'],
  decision: ['Option 1', 'Option 2'],
}

const spreadNames = {
  single: 'One Card Reading',
  three: 'Three Card Reading',
  decision: 'Decision Reading',
}

function ReadingResult({
  readingData,
  onSaveReading,
  onViewJournal,
  onStartNewReading,
  saveStatus,
}) {
  const { topic, question, spread, cards } = readingData
  const labels = spreadLabels[spread] ?? spreadLabels.three
  const overallMessage = readingData.summary ?? buildReadingSummary(cards)

  return (
    <section className={`result-page spread-${spread}`}>
      <header className="result-header">
        <p className="step-kicker">Your Tarot Reading</p>
        <h1>Your Tarot Reading</h1>

        <div className="result-meta">
          <div>
            <span>Your question</span>
            <strong>{question}</strong>
          </div>
          <div>
            <span>Topic</span>
            <strong>{topic}</strong>
          </div>
          <div>
            <span>Reading style</span>
            <strong>{spreadNames[spread] ?? spread}</strong>
          </div>
        </div>
      </header>

      <div className="overall-message">
        <span>Overall message</span>
        <p>{overallMessage}</p>
      </div>

      <div className="result-card-grid">
        {cards.map((card, index) => (
          <article className="result-card" key={`${card.id}-${index}`}>
            <p>{labels[index] ?? `Card ${index + 1}`}</p>
            <img src={card.image} alt={`${card.name} tarot card`} />
            <h2>{card.name}</h2>
            <div className="meaning-block">
              <span>Meaning</span>
              <p>{card.meaning}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="reflection-box">
        <span>Reflection</span>
        <p>What is one small action you can take after this reading?</p>
      </div>

      <div className="result-actions">
        <button className="secondary-button" type="button" onClick={onSaveReading}>
          Save Reading
        </button>
        <button className="secondary-button" type="button" onClick={onViewJournal}>
          View My Journal
        </button>
        <button
          className="primary-button"
          type="button"
          onClick={onStartNewReading}
        >
          Start New Reading
        </button>
      </div>

      {saveStatus && <p className="save-status">{saveStatus}</p>}
    </section>
  )
}

export default ReadingResult
