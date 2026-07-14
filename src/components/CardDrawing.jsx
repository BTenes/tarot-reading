import { useMemo, useState } from 'react'
import { tarotCards } from '../data/tarotCards'

const deckSlots = Array.from({ length: 12 }, (_, index) => index)
const spreadPositions = ['Past', 'Present', 'Future']

function CardDrawing({ question, onComplete }) {
  const [drawnCards, setDrawnCards] = useState([])
  const [selectedSlots, setSelectedSlots] = useState([])

  const remainingCards = useMemo(
    () =>
      tarotCards.filter(
        (card) => !drawnCards.some((drawnCard) => drawnCard.name === card.name),
      ),
    [drawnCards],
  )

  const handleDraw = (slotIndex) => {
    if (selectedSlots.includes(slotIndex) || drawnCards.length >= 3) {
      return
    }

    const randomIndex = Math.floor(Math.random() * remainingCards.length)
    const nextCard = remainingCards[randomIndex]
    const nextDrawnCards = [...drawnCards, nextCard]

    setSelectedSlots([...selectedSlots, slotIndex])
    setDrawnCards(nextDrawnCards)

    if (nextDrawnCards.length === 3) {
      window.setTimeout(() => onComplete(nextDrawnCards), 700)
    }
  }

  return (
    <div className="step-view drawing-view">
      <p className="eyebrow">Draw your spread</p>
      <h1>Choose three cards</h1>
      <p className="support-copy">
        Focus on your question and choose three cards.
      </p>

      <blockquote className="question-preview">{question}</blockquote>

      <div className="card-progress" aria-live="polite">
        <span>{drawnCards.length} / 3 cards selected</span>
        <div className="mini-progress">
          <span style={{ width: `${(drawnCards.length / 3) * 100}%` }}></span>
        </div>
      </div>

      <div className="spread-labels" aria-label="Three card spread positions">
        {spreadPositions.map((position, index) => (
          <div key={position} className="spread-label">
            <span>{position}</span>
            <strong>{drawnCards[index]?.name ?? 'Awaiting card'}</strong>
          </div>
        ))}
      </div>

      <div className="deck-grid">
        {deckSlots.map((slotIndex) => {
          const selectedOrder = selectedSlots.indexOf(slotIndex)
          const card = drawnCards[selectedOrder]
          const isSelected = selectedOrder !== -1

          return (
            <button
              className={`tarot-card draw-card ${isSelected ? 'is-flipped' : ''}`}
              type="button"
              key={slotIndex}
              onClick={() => handleDraw(slotIndex)}
              disabled={isSelected || drawnCards.length >= 3}
              aria-label={
                isSelected
                  ? `${spreadPositions[selectedOrder]} card: ${card.name}`
                  : `Choose card ${slotIndex + 1}`
              }
            >
              <span className="card-inner">
                <span className="card-face card-back">
                  <span className="card-star">✦</span>
                </span>
                <span className="card-face card-front">
                  {card && <img src={card.image} alt="" />}
                  <strong>{card?.name}</strong>
                  <small>{spreadPositions[selectedOrder]}</small>
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default CardDrawing
