import { useState } from 'react'

const maxQuestionLength = 200

const exampleQuestions = [
  'Will I find new opportunities this year?',
  'What should I focus on in my relationship?',
  'Should I make this change?',
]

function QuestionInput({ initialQuestion = '', onContinue }) {
  const [question, setQuestion] = useState(initialQuestion)
  const trimmedQuestion = question.trim()

  const handleSubmit = (event) => {
    event.preventDefault()

    if (trimmedQuestion) {
      onContinue(trimmedQuestion)
    }
  }

  return (
    <section className="question-page">
      <p className="step-kicker">Focus your intention</p>
      <h1>What is on your mind?</h1>
      <p className="page-subtitle">
        Take a moment to focus on your question before drawing your cards.
      </p>

      <form className="question-form" onSubmit={handleSubmit}>
        <label className="question-field">
          <span>Your question</span>
          <textarea
            value={question}
            maxLength={maxQuestionLength}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask anything you would like guidance on..."
            rows="6"
          />
        </label>

        <div className="question-meta">
          <span>{question.length} / {maxQuestionLength}</span>
        </div>

        <div className="example-questions" aria-label="Example questions">
          {exampleQuestions.map((example) => (
            <button
              type="button"
              key={example}
              onClick={() => setQuestion(example)}
            >
              {example}
            </button>
          ))}
        </div>

        <button
          className="primary-button"
          type="submit"
          disabled={!trimmedQuestion}
        >
          Continue
        </button>
      </form>
    </section>
  )
}

export default QuestionInput
