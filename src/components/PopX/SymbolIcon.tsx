import React from 'react';

export interface SymbolChoice {
  name: string;
  label: string;
}

export const SYMBOL_CHOICES: SymbolChoice[] = [
  { name: 'globe', label: 'Globe' },
  { name: 'magnifyingglass', label: 'Search' },
  { name: 'sparkles', label: 'AI / Sparkles' },
  { name: 'link', label: 'Link' },
  { name: 'chevron.left.forwardslash.chevron.right', label: 'Code' },
  { name: 'terminal', label: 'Terminal' },
  { name: 'paperplane', label: 'Send' },
  { name: 'character.book.closed', label: 'Translate' },
  { name: 'book', label: 'Book' },
  { name: 'checklist', label: 'Checklist' },
  { name: 'envelope', label: 'Mail' },
  { name: 'textformat', label: 'Text' },
  { name: 'percent', label: 'Percent' },
  { name: 'lock.open', label: 'Decode' },
  { name: 'square.stack.3d.up', label: 'Shortcut' },
  { name: 'bookmark', label: 'Bookmark' },
  { name: 'bolt', label: 'Action' },
  { name: 'questionmark.circle', label: 'Question' },
];

export default function SymbolIcon({
  name,
  size = 16,
}: {
  name: string;
  size?: number;
}): React.JSX.Element {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };

  switch (name) {
    case 'magnifyingglass':
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      );
    case 'sparkles':
    case 'wand.and.stars':
      return (
        <svg {...common}>
          <path d="M12 3l1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3z" />
          <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />
        </svg>
      );
    case 'link':
      return (
        <svg {...common}>
          <path d="M10 13a5 5 0 0 0 7.54.54l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.15" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-2 2a5 5 0 0 0 7.07 7.07l1.15-1.15" />
        </svg>
      );
    case 'chevron.left.forwardslash.chevron.right':
      return (
        <svg {...common}>
          <path d="m8 8-4 4 4 4" />
          <path d="m16 8 4 4-4 4" />
          <path d="m13.5 5-3 14" />
        </svg>
      );
    case 'terminal':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="m7 9 3 3-3 3" />
          <path d="M13 15h4" />
        </svg>
      );
    case 'paperplane':
      return (
        <svg {...common}>
          <path d="M21 3 10 14" />
          <path d="M21 3 14 21l-4-7-7-4 18-7z" />
        </svg>
      );
    case 'character.book.closed':
    case 'book':
      return (
        <svg {...common}>
          <path d="M5 4h11a3 3 0 0 1 3 3v13H7a2 2 0 0 0-2 2V4z" />
          <path d="M5 18h14" />
        </svg>
      );
    case 'checklist':
      return (
        <svg {...common}>
          <path d="m4 7 2 2 4-4" />
          <path d="M13 7h7" />
          <path d="m4 15 2 2 4-4" />
          <path d="M13 15h7" />
        </svg>
      );
    case 'envelope':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      );
    case 'textformat':
      return (
        <svg {...common}>
          <path d="M4 18 9 6l5 12" />
          <path d="M6 14h6" />
          <path d="M16 12h4a2 2 0 0 1 0 4h-4v-6a2 2 0 0 1 4 0" />
        </svg>
      );
    case 'percent':
      return (
        <svg {...common}>
          <path d="M19 5 5 19" />
          <circle cx="7" cy="7" r="2.2" />
          <circle cx="17" cy="17" r="2.2" />
        </svg>
      );
    case 'lock.open':
      return (
        <svg {...common}>
          <rect x="4" y="11" width="16" height="9" rx="2.5" />
          <path d="M8 11V7a4 4 0 0 1 7.5-1.9" />
        </svg>
      );
    case 'square.stack.3d.up':
      return (
        <svg {...common}>
          <path d="m12 3 9 5-9 5-9-5 9-5z" />
          <path d="m3 12 9 5 9-5" />
          <path d="m3 16 9 5 9-5" />
        </svg>
      );
    case 'bookmark':
      return (
        <svg {...common}>
          <path d="M6 4h12v17l-6-4-6 4V4z" />
        </svg>
      );
    case 'bolt':
      return (
        <svg {...common}>
          <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />
        </svg>
      );
    case 'questionmark.circle':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9.5 9.5a2.5 2.5 0 0 1 5 .5c0 1.8-2.5 2-2.5 3.5" />
          <circle cx="12" cy="17" r="0.6" fill="currentColor" />
        </svg>
      );
    case 'globe':
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8" />
          <path d="M3.6 15h16.8" />
          <path d="M12 3a13.5 13.5 0 0 1 0 18" />
          <path d="M12 3a13.5 13.5 0 0 0 0 18" />
        </svg>
      );
  }
}
