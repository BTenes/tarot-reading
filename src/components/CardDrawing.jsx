import { useMemo, useState } from 'react'
import { tarotCards } from '../data/tarotCards'

const spreadCardCounts = {
  single: 1,
  three: 3,
  decision: 2,
}

const spreadLabels = {
  single: ['Guidance'],
  three: ['Past', 'Present', 'Future'],
  decision: ['Path A', 'Path B'],
}

const deckSlots = Array.from({ length: 9 }, (_, index) => index)

function CardDrawing({ question, spread, onComplete }) {
  const cardCount = spreadCardCounts[spread] ?? 3
  const positionLabels = spreadLabels[spread] ?? spreadLabels.three
  const [selectedCards, setSelectedCards] = useState([])
  const [selectedSlots, setSelectedSlots] = useState([])

  const availableCards = useMemo(
    () =>
      tarotCards.filter(
        (card) => !selectedCards.some((selectedCard) => selectedCard.id === card.id),
      ),
    [selectedCards],
  )

  const handleCardSelect = (slotIndex) => {
    if (selectedSlots.includes(slotIndex) || selectedCards.length >= cardCount) {
      return
    }

    const randomIndex = Math.floor(Math.random() * availableCards.length)
    const nextCard = availableCards[randomIndex]
    const nextCards = [...selectedCards, nextCard]

    setSelectedSlots((currentSlots) => [...currentSlots, slotIndex])
    setSelectedCards(nextCards)

    if (nextCards.length === cardCount) {
      window.setTimeout(() => onComplete(nextCards), 850)
    }
  }

  return (
    <section className="card-drawing-page">
      <p className="step-kicker">Draw your cards</p>
      <h1>Focus on your question and choose your cards.</h1>

      <blockquote className="draw-question">{question}</blockquote>

      <div className="draw-progress" aria-live="polite">
        <span>
          {selectedCards.length} / {cardCount} cards selected
        </span>
        <div className="draw-progress-track">
          <span style={{ width: `${(selectedCards.length / cardCount) * 100}%` }} />
        </div>
      </div>

      <div className="position-row" aria-label="Card positions">
        {positionLabels.map((label, index) => (
          <div className="position-card" key={label}>
            <span>{label}</span>
            <strong>{selectedCards[index]?.name ?? 'Awaiting card'}</strong>
          </div>
        ))}
      </div>

      <div className="draw-deck" aria-label="Face-down tarot cards">
        {deckSlots.map((slotIndex) => {
          const selectedOrder = selectedSlots.indexOf(slotIndex)
          const card = selectedCards[selectedOrder]
          const isSelected = selectedOrder !== -1
          const isDisabled = isSelected || selectedCards.length >= cardCount

          return (
            <button
              className={`draw-card ${isSelected ? 'is-flipped' : ''}`}
              type="button"
              key={slotIndex}
              onClick={() => handleCardSelect(slotIndex)}
              disabled={isDisabled}
              aria-label={
                isSelected
                  ? `${positionLabels[selectedOrder]} card: ${card.name}`
                  : `Draw tarot card ${slotIndex + 1}`
              }
            >
              <span className="draw-card-inner">
                <span className="draw-card-face draw-card-back">
                  <span>🂠</span>
                </span>
                <span className="draw-card-face draw-card-front">
                  {card && (
                    <>
                      <img src={card.image} alt="" />
                      <strong>{card.name}</strong>
                    </>
                  )}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default CardDrawing
