function LandingPage({ onStart }) {
  return (
    <div className="step-view landing-view">
      <div className="moon-mark" aria-hidden="true">
        <span></span>
      </div>
      <p className="eyebrow">Three-card tarot spread</p>
      <h1>Tarot Reading</h1>
      <p className="intro-copy">
        Ask a question and discover what the cards reveal.
      </p>
      <button className="primary-button" type="button" onClick={onStart}>
        Start Reading
      </button>
    </div>
  )
}

export default LandingPage
