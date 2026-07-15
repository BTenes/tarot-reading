const createPlaceholderCard = (name, symbol, colors) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 500">
      <defs>
        <linearGradient id="card-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${colors[0]}"/>
          <stop offset="58%" stop-color="${colors[1]}"/>
          <stop offset="100%" stop-color="${colors[2]}"/>
        </linearGradient>
        <radialGradient id="aura" cx="50%" cy="36%" r="58%">
          <stop offset="0%" stop-color="#fff4bd" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="#fff4bd" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="320" height="500" rx="30" fill="url(#card-bg)"/>
      <rect x="18" y="18" width="284" height="464" rx="22" fill="none" stroke="#d4af37" stroke-width="5"/>
      <rect x="38" y="38" width="244" height="424" rx="18" fill="rgba(11, 7, 24, 0.34)" stroke="#fff0b8" stroke-opacity="0.46"/>
      <circle cx="160" cy="190" r="120" fill="url(#aura)"/>
      <text x="160" y="226" text-anchor="middle" font-size="96" font-family="Georgia, serif" fill="#fff7d6">${symbol}</text>
      <path d="M72 330 C116 300 204 300 248 330" fill="none" stroke="#d4af37" stroke-width="4" stroke-linecap="round"/>
      <text x="160" y="390" text-anchor="middle" font-size="24" font-family="Georgia, serif" fill="#fff7d6">${name}</text>
      <text x="160" y="430" text-anchor="middle" font-size="14" letter-spacing="6" font-family="Arial, sans-serif" fill="#d4af37">TAROT</text>
    </svg>
  `

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export const tarotCards = [
  {
    id: 1,
    name: 'The Fool',
    meaning: 'New beginnings, opportunities, and exploration.',
    keywords: ['new start', 'freedom', 'adventure'],
    image: createPlaceholderCard('The Fool', '☀', ['#241047', '#6d28d9', '#d4af37']),
  },
  {
    id: 2,
    name: 'The Magician',
    meaning: 'Focused intention, confidence, and the power to create change.',
    keywords: ['manifestation', 'skill', 'action'],
    image: createPlaceholderCard('The Magician', '✦', ['#111827', '#4c1d95', '#c084fc']),
  },
  {
    id: 3,
    name: 'The High Priestess',
    meaning: 'Intuition, mystery, and wisdom beneath the surface.',
    keywords: ['intuition', 'secrets', 'inner voice'],
    image: createPlaceholderCard('High Priestess', '☾', ['#0f172a', '#334155', '#a78bfa']),
  },
  {
    id: 4,
    name: 'The Empress',
    meaning: 'Creativity, care, abundance, and natural growth.',
    keywords: ['nurturing', 'growth', 'beauty'],
    image: createPlaceholderCard('The Empress', '✿', ['#2f1b45', '#7c3aed', '#e9c46a']),
  },
  {
    id: 5,
    name: 'The Emperor',
    meaning: 'Structure, stability, leadership, and clear boundaries.',
    keywords: ['authority', 'foundation', 'discipline'],
    image: createPlaceholderCard('The Emperor', '♜', ['#1f2937', '#7f1d1d', '#f59e0b']),
  },
  {
    id: 6,
    name: 'The Lovers',
    meaning: 'Connection, alignment, choice, and meaningful partnership.',
    keywords: ['love', 'choice', 'harmony'],
    image: createPlaceholderCard('The Lovers', '♡', ['#311443', '#9333ea', '#f0abfc']),
  },
  {
    id: 7,
    name: 'The Chariot',
    meaning: 'Momentum, discipline, and moving forward with purpose.',
    keywords: ['willpower', 'drive', 'victory'],
    image: createPlaceholderCard('The Chariot', '◆', ['#111827', '#3730a3', '#facc15']),
  },
  {
    id: 8,
    name: 'Strength',
    meaning: 'Courage, patience, compassion, and steady inner power.',
    keywords: ['courage', 'patience', 'heart'],
    image: createPlaceholderCard('Strength', '∞', ['#291334', '#be185d', '#fbbf24']),
  },
  {
    id: 9,
    name: 'The Hermit',
    meaning: 'Reflection, solitude, guidance, and searching for truth.',
    keywords: ['reflection', 'wisdom', 'solitude'],
    image: createPlaceholderCard('The Hermit', '✺', ['#0b1120', '#365314', '#d9f99d']),
  },
  {
    id: 10,
    name: 'The Star',
    meaning: 'Hope, renewal, healing, and trust in what comes next.',
    keywords: ['hope', 'healing', 'renewal'],
    image: createPlaceholderCard('The Star', '✧', ['#172554', '#2563eb', '#bae6fd']),
  },
]
