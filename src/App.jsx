import { useState } from 'react'
import './App.css'
import CardDrawing from './components/CardDrawing'
import Journal from './components/Journal'
import QuestionInput from './components/QuestionInput'
import ReadingResult from './components/ReadingResult'
import SpreadSelection from './components/SpreadSelection'
import TopicSelection from './components/TopicSelection'
import Welcome from './components/Welcome'
import { buildReadingSummary } from './utils/readingSummary'
import { loadSavedReadings, saveTarotReading } from './utils/readingStorage'

function App() {
  const [currentStep, setCurrentStep] = useState(1)
  const [readingData, setReadingData] = useState({
    topic: '',
    question: '',
    spread: '',
    cards: [],
    summary: '',
  })
  const [savedReadings, setSavedReadings] = useState(loadSavedReadings)
  const [saveStatus, setSaveStatus] = useState('')

  const handleStartReading = () => {
    setSaveStatus('')
    setCurrentStep(2)
  }

  const handleTopicSelect = (topic) => {
    setSaveStatus('')
    setReadingData((currentData) => ({
      ...currentData,
      topic,
    }))
    setCurrentStep(3)
  }

  const handleQuestionSubmit = (question) => {
    setSaveStatus('')
    setReadingData((currentData) => ({
      ...currentData,
      question,
    }))
    setCurrentStep(4)
  }

  const handleSpreadSelect = (spread) => {
    setSaveStatus('')
    setReadingData((currentData) => ({
      ...currentData,
      spread,
    }))
    setCurrentStep(5)
  }

  const handleCardsComplete = (cards) => {
    const summary = buildReadingSummary(cards)

    setReadingData((currentData) => ({
      ...currentData,
      cards,
      summary,
    }))
    setCurrentStep(6)
  }

  const resetReading = () => {
    setReadingData({
      topic: '',
      question: '',
      spread: '',
      cards: [],
      summary: '',
    })
    setSaveStatus('')
    setCurrentStep(1)
  }

  const saveReading = () => {
    const summary = readingData.summary || buildReadingSummary(readingData.cards)
    const readings = saveTarotReading(readingData, summary)

    setSavedReadings(readings)
    setReadingData((currentData) => ({
      ...currentData,
      summary,
    }))
    setSaveStatus('Saved to your journal.')
  }

  const viewJournal = () => {
    setSaveStatus('')
    setSavedReadings(loadSavedReadings())
    setCurrentStep(7)
  }

  const viewSavedReading = (reading) => {
    setReadingData({
      topic: reading.topic,
      question: reading.question,
      spread: reading.spread,
      cards: reading.cards,
      summary: reading.summary,
    })
    setSaveStatus('')
    setCurrentStep(6)
  }

  return (
    <main className="app-shell">
      {currentStep === 1 && <Welcome onStart={handleStartReading} />}

      {currentStep === 2 && <TopicSelection onSelect={handleTopicSelect} />}

      {currentStep === 3 && (
        <QuestionInput
          initialQuestion={readingData.question}
          onContinue={handleQuestionSubmit}
        />
      )}

      {currentStep === 4 && (
        <SpreadSelection
          initialSpread={readingData.spread}
          onSelect={handleSpreadSelect}
        />
      )}

      {currentStep === 5 && (
        <CardDrawing
          question={readingData.question}
          spread={readingData.spread}
          onComplete={handleCardsComplete}
        />
      )}

      {currentStep === 6 && (
        <ReadingResult
          readingData={readingData}
          onSaveReading={saveReading}
          onViewJournal={viewJournal}
          onStartNewReading={resetReading}
          saveStatus={saveStatus}
        />
      )}

      {currentStep === 7 && (
        <Journal
          readings={savedReadings}
          onStartReading={resetReading}
          onViewReading={viewSavedReading}
        />
      )}
    </main>
  )
}

export default App
