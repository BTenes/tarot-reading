export function buildReadingSummary(cards) {
  const keywords = cards.flatMap((card) => card.keywords ?? []).slice(0, 3)

  if (keywords.length === 0) {
    return 'Your cards invite a moment of reflection, patience, and honest attention to what is unfolding.'
  }

  const readableKeywords = keywords.join(', ')

  return `Your cards suggest themes of ${readableKeywords}. Rather than a fixed prediction, this reading offers a reflective lens for your next choice.`
}
