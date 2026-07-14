const spreadPositions = ['Past', 'Present', 'Future']

function ResultPage({ question, selectedCards, onRestart }) {
  return (
    <div className="step-view result-view">
      <p className="eyebrow">Your reading</p>
      <h1>The cards have spoken</h1>

      <div className="result-question">
        <span>The question you asked</span>
        <blockquote>{question}</blockquote>
      </div>

      <div className="result-grid">
        {selectedCards.map((card, index) => (
          <article className="result-card" key={`${card.name}-${index}`}>
            <p className="position-label">{spreadPositions[index]}</p>
            <img src={card.image} alt={`${card.name} tarot card`} />
            <h2>{card.name}</h2>
            <p>{card.meaning}</p>
          </article>
        ))}
      </div>

      <button className="primary-button" type="button" onClick={onRestart}>
        Start Another Reading
      </button>
    </div>
  )
}

export default ResultPage
