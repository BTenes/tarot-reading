const storageKey = 'tarotReadings'

function canUseStorage() {
  try {
    return typeof window !== 'undefined' && Boolean(window.localStorage)
  } catch {
    return false
  }
}

function createReadingId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export function loadSavedReadings() {
  if (!canUseStorage()) {
    return []
  }

  try {
    const savedReadings = window.localStorage.getItem(storageKey)
    return savedReadings ? JSON.parse(savedReadings) : []
  } catch {
    return []
  }
}

export function saveTarotReading(readingData, summary) {
  const savedReading = {
    id: createReadingId(),
    date: new Date().toISOString(),
    topic: readingData.topic,
    question: readingData.question,
    spread: readingData.spread,
    cards: readingData.cards,
    summary,
  }

  const readings = [...loadSavedReadings(), savedReading]

  try {
    if (canUseStorage()) {
      window.localStorage.setItem(storageKey, JSON.stringify(readings))
    }
  } catch {
    return readings
  }

  return readings
}
