import { useState } from 'react'

function QuestionInput({ onContinue, question }) {
  const [draftQuestion, setDraftQuestion] = useState(question)
  const [hasTriedSubmit, setHasTriedSubmit] = useState(false)
  const isEmpty = draftQuestion.trim().length === 0

  const handleSubmit = (event) => {
    event.preventDefault()
    setHasTriedSubmit(true)

    if (isEmpty) {
      return
    }

    onContinue(draftQuestion.trim())
  }

  return (
    <form className="step-view question-view" onSubmit={handleSubmit}>
      <p className="eyebrow">Set your intention</p>
      <h1>What would you like to ask?</h1>
      <p className="support-copy">
        Keep it open-ended, personal, and focused on what you can understand or
        choose next.
      </p>

      <label className="question-field">
        <span>Your question</span>
        <textarea
          value={draftQuestion}
          onChange={(event) => setDraftQuestion(event.target.value)}
          placeholder="Should I change my career?"
          rows="4"
        />
      </label>

      {hasTriedSubmit && isEmpty && (
        <p className="field-error">Enter a question before continuing.</p>
      )}

      <div className="example-row" aria-label="Example questions">
        <span>Will my relationship improve?</span>
        <span>What should I focus on this month?</span>
      </div>

      <button className="primary-button" type="submit" disabled={isEmpty}>
        Continue
      </button>
    </form>
  )
}

export default QuestionInput
