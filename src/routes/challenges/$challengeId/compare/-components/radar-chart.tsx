import { RUBRIC_LABELS } from '@/lib/rubric';
import { RUBRIC_KEYS, type CompareCandidate } from './types';

const RINGS = [20, 40, 60, 80, 100];
const TICKS = [25, 50, 75];

export function RadarChart({
  candidates,
  visibleIds,
  size = 460,
}: {
  candidates: CompareCandidate[];
  visibleIds: Set<string>;
  size?: number;
}) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.36;
  const n = RUBRIC_KEYS.length;

  const point = (i: number, value: number): [number, number] => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    const r = (value / 100) * radius;
    return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r];
  };
  const labelPoint = (i: number, extra = 22): [number, number] => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    return [
      cx + Math.cos(angle) * (radius + extra),
      cy + Math.sin(angle) * (radius + extra),
    ];
  };

  const visibleNames = candidates
    .filter((c) => visibleIds.has(c.id))
    .map((c) => c.name)
    .join(', ');

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width="100%"
      role="img"
      aria-label={`Radar chart comparing rubric scores for ${visibleNames || 'no candidates'}.`}
      className="block"
      style={{ maxWidth: size, overflow: 'visible' }}
    >
      {RINGS.map((p) => {
        const pts = RUBRIC_KEYS.map((_, i) => point(i, p).join(',')).join(' ');
        return (
          <polygon
            key={p}
            points={pts}
            fill={p === 20 ? 'var(--color-subtle-bg)' : 'none'}
            stroke="var(--color-border)"
            strokeWidth={p === 100 ? 1.25 : 1}
            strokeDasharray={p === 100 ? 'none' : '2 3'}
          />
        );
      })}

      {RUBRIC_KEYS.map((key, i) => {
        const [x, y] = point(i, 100);
        return (
          <line
            key={key}
            x1={cx}
            y1={cy}
            x2={x}
            y2={y}
            stroke="var(--color-border)"
            strokeWidth="1"
          />
        );
      })}

      {TICKS.map((p) => (
        <text
          key={p}
          x={cx + 4}
          y={cy - (p / 100) * radius + 4}
          fontSize="9"
          fill="var(--color-fg-faint)"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        >
          {p}
        </text>
      ))}

      {candidates.map((c) => {
        if (!visibleIds.has(c.id)) return null;
        const pts = RUBRIC_KEYS.map((key, i) =>
          point(i, c.scores[key]).join(','),
        ).join(' ');
        return (
          <g key={c.id}>
            <polygon
              points={pts}
              fill={c.color}
              fillOpacity="0.13"
              stroke={c.color}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {RUBRIC_KEYS.map((key, i) => {
              const [x, y] = point(i, c.scores[key]);
              return (
                <circle
                  key={key}
                  cx={x}
                  cy={y}
                  r="3.75"
                  fill={c.color}
                  stroke="var(--color-card)"
                  strokeWidth="1.5"
                />
              );
            })}
          </g>
        );
      })}

      {RUBRIC_KEYS.map((key, i) => {
        const [x, y] = labelPoint(i);
        const cos = Math.cos((Math.PI * 2 * i) / n - Math.PI / 2);
        const anchor = cos > 0.25 ? 'start' : cos < -0.25 ? 'end' : 'middle';
        return (
          <text
            key={key}
            x={x}
            y={y}
            fontSize="12.5"
            fontWeight="600"
            fill="var(--color-fg)"
            textAnchor={anchor}
            dominantBaseline="middle"
          >
            {RUBRIC_LABELS[key]}
          </text>
        );
      })}
    </svg>
  );
}
