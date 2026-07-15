import { useState } from 'react'

const topics = [
  {
    title: 'Love & Relationships',
    icon: '❤️',
  },
  {
    title: 'Career & Study',
    icon: '💼',
  },
  {
    title: 'Personal Growth',
    icon: '🌱',
  },
  {
    title: 'Finance',
    icon: '💰',
  },
  {
    title: 'General Guidance',
    icon: '✨',
  },
]

function TopicSelection({ onSelect }) {
  const [selectedTopic, setSelectedTopic] = useState('')

  const handleContinue = () => {
    if (selectedTopic) {
      onSelect(selectedTopic)
    }
  }

  return (
    <section className="topic-page">
      <p className="step-kicker">Choose reading intention</p>
      <h1>What would you like guidance about?</h1>

      <div className="topic-grid">
        {topics.map((topic) => (
          <button
            className={`topic-card ${
              selectedTopic === topic.title ? 'is-selected' : ''
            }`}
            type="button"
            key={topic.title}
            onClick={() => setSelectedTopic(topic.title)}
          >
            <span className="topic-icon" aria-hidden="true">
              {topic.icon}
            </span>
            <span>{topic.title}</span>
          </button>
        ))}
      </div>

      <button
        className="primary-button"
        type="button"
        onClick={handleContinue}
        disabled={!selectedTopic}
      >
        Continue
      </button>
    </section>
  )
}

export default TopicSelection
