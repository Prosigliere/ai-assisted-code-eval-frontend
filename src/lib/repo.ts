export function stripProtocol(url: string): string {
  return url.replace(/^https?:\/\//, '');
}

export function truncateMiddle(str: string, maxLen: number): string {
  if (str.length <= maxLen) return str;
  const half = Math.floor((maxLen - 1) / 2);
  return `${str.slice(0, half)}\u2026${str.slice(str.length - half)}`;
}
