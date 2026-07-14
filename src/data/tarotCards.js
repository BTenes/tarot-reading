const createCardImage = (name, symbol, palette) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 500">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${palette[0]}"/>
          <stop offset="55%" stop-color="${palette[1]}"/>
          <stop offset="100%" stop-color="${palette[2]}"/>
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stop-color="#fff6c8" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#fff6c8" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="320" height="500" rx="28" fill="url(#bg)"/>
      <rect x="18" y="18" width="284" height="464" rx="20" fill="none" stroke="#f7d37a" stroke-width="5"/>
      <rect x="34" y="34" width="252" height="432" rx="14" fill="rgba(5, 4, 16, 0.34)" stroke="#fff0b8" stroke-opacity="0.55"/>
      <circle cx="160" cy="190" r="118" fill="url(#glow)"/>
      <text x="160" y="224" text-anchor="middle" font-size="96" font-family="Georgia, serif" fill="#fff4bd">${symbol}</text>
      <path d="M76 332 C116 308 204 308 244 332" fill="none" stroke="#f7d37a" stroke-width="4" stroke-linecap="round"/>
      <text x="160" y="390" text-anchor="middle" font-size="24" font-family="Georgia, serif" fill="#fff8dc">${name}</text>
      <text x="160" y="432" text-anchor="middle" font-size="15" letter-spacing="5" font-family="Arial, sans-serif" fill="#f7d37a">TAROT</text>
    </svg>
  `

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export const tarotCards = [
  {
    name: 'The Fool',
    meaning: 'New beginnings, fresh courage, and the invitation to trust the path ahead.',
    image: createCardImage('The Fool', '☀', ['#2b1055', '#6b2bbf', '#d9a441']),
  },
  {
    name: 'The Magician',
    meaning: 'Focused intention, skillful action, and the power to turn ideas into form.',
    image: createCardImage('The Magician', '✦', ['#14213d', '#6d28d9', '#c084fc']),
  },
  {
    name: 'The High Priestess',
    meaning: 'Inner wisdom, hidden knowledge, and listening closely to your intuition.',
    image: createCardImage('High Priestess', '☾', ['#0f172a', '#334155', '#a78bfa']),
  },
  {
    name: 'The Empress',
    meaning: 'Growth, care, creativity, and allowing something meaningful to flourish.',
    image: createCardImage('The Empress', '✿', ['#2f1b45', '#7c3aed', '#e9c46a']),
  },
  {
    name: 'The Emperor',
    meaning: 'Structure, boundaries, leadership, and choosing a stable foundation.',
    image: createCardImage('The Emperor', '♜', ['#1f2937', '#7f1d1d', '#f59e0b']),
  },
  {
    name: 'The Lovers',
    meaning: 'Connection, alignment, choices, and honoring what your heart knows.',
    image: createCardImage('The Lovers', '♡', ['#311443', '#9333ea', '#f0abfc']),
  },
  {
    name: 'The Chariot',
    meaning: 'Momentum, discipline, and moving forward by bringing your will into focus.',
    image: createCardImage('The Chariot', '◆', ['#111827', '#3730a3', '#facc15']),
  },
  {
    name: 'Strength',
    meaning: 'Patience, compassion, quiet confidence, and courage without force.',
    image: createCardImage('Strength', '∞', ['#291334', '#be185d', '#fbbf24']),
  },
  {
    name: 'The Hermit',
    meaning: 'Reflection, solitude, and finding a guiding light through honest attention.',
    image: createCardImage('The Hermit', '✺', ['#0b1120', '#365314', '#d9f99d']),
  },
  {
    name: 'Wheel of Fortune',
    meaning: 'Change, timing, and a turning point that asks you to adapt.',
    image: createCardImage('Wheel', '◎', ['#1e1b4b', '#7c2d12', '#fde68a']),
  },
  {
    name: 'Justice',
    meaning: 'Truth, accountability, balance, and the consequences of clear choices.',
    image: createCardImage('Justice', '⚖', ['#111827', '#0f766e', '#f5d06f']),
  },
  {
    name: 'The Star',
    meaning: 'Hope, renewal, healing, and a reminder that the future still has light.',
    image: createCardImage('The Star', '✧', ['#172554', '#2563eb', '#bae6fd']),
  },
]
