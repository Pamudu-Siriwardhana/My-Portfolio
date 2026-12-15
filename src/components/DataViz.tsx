/**
 * "Turning data into decisions": a small classification chart.
 * Filled dots and rings are two classes, the dashed curve is the model's
 * decision boundary, and the pulsing point is a new prediction.
 * Animates once its <Reveal> parent scrolls into view (see .data-viz in globals.css).
 */
const classA: [number, number][] = [
  [35, 110], [60, 95], [70, 128], [55, 155], [42, 188], [88, 148],
  [80, 180], [110, 170], [125, 195], [150, 198], [105, 130],
];
const classB: [number, number][] = [
  [120, 40], [150, 55], [175, 80], [200, 60], [225, 95], [190, 122],
  [160, 30], [140, 78], [205, 100], [228, 150], [215, 38],
];

/** Stretch the chart vertically so it fills its tall tile. */
const Y = (y: number) => Math.round(y * 1.3);

export default function DataViz({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 296" className={`data-viz ${className}`} role="img" aria-label="Scatter plot of two classes of data split by a decision boundary, with a new point being classified">
      {/* axes */}
      <path d="M20 14 V273 H246" fill="none" stroke="var(--line-strong)" strokeWidth="1" />
      <text x="24" y="12" fontSize="8" fill="var(--dim)" fontFamily="var(--font-mono)">x₂</text>
      <text x="238" y="287" fontSize="8" fill="var(--dim)" fontFamily="var(--font-mono)">x₁</text>

      {/* decision boundary */}
      <path className="dv-boundary" d="M50 26 C 110 120, 150 164, 240 263" fill="none" stroke="var(--muted)" strokeWidth="1.25" strokeDasharray="4 5" strokeLinecap="round" />

      {classA.map(([x, y], i) => (
        <circle key={`a${i}`} className="dv-pt" style={{ "--i": i } as React.CSSProperties} cx={x} cy={Y(y)} r="4" fill="var(--fg)" />
      ))}
      {classB.map(([x, y], i) => (
        <circle key={`b${i}`} className="dv-pt" style={{ "--i": i + 3 } as React.CSSProperties} cx={x} cy={Y(y)} r="3.4" fill="none" stroke="var(--fg)" strokeWidth="1.4" />
      ))}

      {/* new point being classified */}
      <g className="dv-new">
        <circle className="dv-halo" cx="182" cy="182" r="9" fill="none" stroke="var(--fg)" strokeWidth="1" />
        <circle cx="182" cy="182" r="4.2" fill="var(--bg)" stroke="var(--fg)" strokeWidth="1.6" />
        <path d="M188 188 L203 203" stroke="var(--dim)" strokeWidth="1" />
        <text x="205" y="213" fontSize="9" fill="var(--muted)" fontFamily="var(--font-mono)">→ ○</text>
      </g>
    </svg>
  );
}
