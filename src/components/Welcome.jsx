function Welcome({ onStart }) {
  return (
    <section className="welcome-page">
      <div className="tarot-symbol" aria-hidden="true">
        ☾
      </div>

      <p className="step-kicker">Begin your reading</p>
      <h1>Tarot Reading</h1>
      <p className="welcome-subtitle">
        Ask a question and discover what the cards reveal.
      </p>

      <button className="primary-button" type="button" onClick={onStart}>
        Start Reading
      </button>
    </section>
  )
}

export default Welcome
