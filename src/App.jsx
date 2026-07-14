import { useMemo, useState } from 'react'
import './App.css'
import CardDrawing from './components/CardDrawing'
import LandingPage from './components/LandingPage'
import ProgressBar from './components/ProgressBar'
import QuestionInput from './components/QuestionInput'
import ResultPage from './components/ResultPage'

const steps = ['Welcome', 'Question', 'Cards', 'Reading']

function App() {
  const [currentStep, setCurrentStep] = useState(0)
  const [userQuestion, setUserQuestion] = useState('')
  const [selectedCards, setSelectedCards] = useState([])

  const stepProgress = useMemo(
    () => ((currentStep + 1) / steps.length) * 100,
    [currentStep],
  )

  const startReading = () => {
    setCurrentStep(1)
  }

  const saveQuestion = (question) => {
    setUserQuestion(question)
    setCurrentStep(2)
  }

  const finishCardDrawing = (cards) => {
    setSelectedCards(cards)
    setCurrentStep(3)
  }

  const startAnotherReading = () => {
    setCurrentStep(0)
    setUserQuestion('')
    setSelectedCards([])
  }

  return (
    <main className="app-shell">
      <ProgressBar
        currentStep={currentStep}
        steps={steps}
        progress={stepProgress}
      />

      <section className="experience-panel">
        {currentStep === 0 && <LandingPage onStart={startReading} />}

        {currentStep === 1 && (
          <QuestionInput onContinue={saveQuestion} question={userQuestion} />
        )}

        {currentStep === 2 && (
          <CardDrawing
            question={userQuestion}
            onComplete={finishCardDrawing}
          />
        )}

        {currentStep === 3 && (
          <ResultPage
            question={userQuestion}
            selectedCards={selectedCards}
            onRestart={startAnotherReading}
          />
        )}
      </section>
    </main>
  )
}

export default App
