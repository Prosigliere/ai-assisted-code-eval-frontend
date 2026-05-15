const colors = [
  { bg: '#DBEAFE', fg: '#1D4ED8' },
  { bg: '#DCFCE7', fg: '#15803D' },
  { bg: '#FEF3C7', fg: '#92400E' },
  { bg: '#FEE2E2', fg: '#B91C1C' },
  { bg: '#F3E8FF', fg: '#7C3AED' },
  { bg: '#FFEDD5', fg: '#C2410C' },
  { bg: '#CFFAFE', fg: '#0E7490' },
  { bg: '#FCE7F3', fg: '#BE185D' },
];

export function getAvatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

export function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}
