function ProgressBar({ currentStep, steps, progress }) {
  return (
    <nav className="progress-shell" aria-label="Reading progress">
      <div className="progress-track">
        <span style={{ width: `${progress}%` }}></span>
      </div>
      <ol>
        {steps.map((step, index) => (
          <li
            className={index === currentStep ? 'is-active' : ''}
            key={step}
            aria-current={index === currentStep ? 'step' : undefined}
          >
            <span>{index + 1}</span>
            {step}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default ProgressBar
