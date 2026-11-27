const ink = "var(--color-ink)";
const muted = "var(--color-muted)";
const faint = "var(--color-faint)";
const border = "var(--color-border2)";

export function InternFlowDiagram() {
  const stages = [
    { label: "Wishlist", x: 40 },
    { label: "Applied", x: 230 },
    { label: "Interview", x: 420 },
    { label: "Offer", x: 610 },
  ];
  return (
    <svg viewBox="0 0 800 420" className="w-full" style={{ fontFamily: "inherit" }}>
      {stages.map((s, i) => (
        <g key={s.label}>
          <rect x={s.x} y={60} width={150} height={56} rx={8} fill="none" stroke={border} />
          <text x={s.x + 75} y={93} textAnchor="middle" fontSize="14" fill={ink}>
            {s.label}
          </text>
          {i < stages.length - 1 && (
            <path
              d={`M${s.x + 150} 88 L${s.x + 180} 88`}
              stroke={faint}
              strokeWidth="1.5"
              markerEnd="url(#arrow)"
            />
          )}
        </g>
      ))}

      <path d="M495 116 L495 190" stroke={faint} strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow)" />
      <rect x={330} y={190} width={330} height={100} rx={8} fill="none" stroke={border} strokeDasharray="3 3" />
      <text x={495} y={222} textAnchor="middle" fontSize="13" fill={ink}>
        AI interview-prep assistant
      </text>
      <text x={495} y={246} textAnchor="middle" fontSize="12" fill={muted}>
        Claude-powered coffee-chat
      </text>
      <text x={495} y={266} textAnchor="middle" fontSize="12" fill={muted}>
        and mock-interview prep
      </text>

      <text x={40} y={330} fontSize="13" fill={muted}>
        97 applications tracked · one pipeline from application to offer
      </text>

      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" fill={faint} />
        </marker>
      </defs>
    </svg>
  );
}

export function StockAnomalyDiagram() {
  const points = [
    [20, 180], [60, 160], [100, 190], [140, 150], [180, 170], [220, 120],
    [260, 200], [300, 95], [340, 185], [380, 160], [420, 130], [460, 210],
    [500, 150], [540, 90], [580, 170],
  ];
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]} ${p[1]}`).join(" ");
  const anomalies = [points[7], points[13]];

  return (
    <svg viewBox="0 0 800 340" className="w-full" style={{ fontFamily: "inherit" }}>
      <g transform="translate(60,30)">
        <path d={path} fill="none" stroke={muted} strokeWidth="1.5" />
        {anomalies.map((p, i) => (
          <g key={i}>
            <circle cx={p[0]} cy={p[1]} r={6} fill="none" stroke={ink} strokeWidth="1.5" />
            <line x1={p[0]} y1={p[1] - 6} x2={p[0]} y2={p[1] - 40} stroke={faint} strokeWidth="1" />
          </g>
        ))}
        <text x={anomalies[0][0]} y={anomalies[0][1] - 48} textAnchor="middle" fontSize="12" fill={ink}>
          Isolation Forest flags
        </text>
        <text x={anomalies[1][0]} y={anomalies[1][1] - 48} textAnchor="middle" fontSize="12" fill={ink}>
          Claude explains why
        </text>
        <line x1={0} y1={230} x2={600} y2={230} stroke={border} />
        <text x={0} y={255} fontSize="12" fill={faint}>
          2 years of OHLCV data
        </text>
      </g>
    </svg>
  );
}

export function NbaDiagram() {
  const nodes = [
    "Box scores + moneyline odds",
    "SQLite feature store",
    "Logistic regression model",
    "Model prob vs. market prob",
  ];
  return (
    <svg viewBox="0 0 800 300" className="w-full" style={{ fontFamily: "inherit" }}>
      {nodes.map((label, i) => {
        const x = 20 + i * 195;
        return (
          <g key={label}>
            <rect x={x} y={90} width={170} height={70} rx={8} fill="none" stroke={border} />
            <foreignObject x={x + 10} y={100} width={150} height={50}>
              <div
                style={{
                  fontSize: "12px",
                  lineHeight: 1.4,
                  color: ink,
                  textAlign: "center",
                  fontFamily: "inherit",
                }}
              >
                {label}
              </div>
            </foreignObject>
            {i < nodes.length - 1 && (
              <path d={`M${x + 170} 125 L${x + 195} 125`} stroke={faint} strokeWidth="1.5" markerEnd="url(#arrow2)" />
            )}
          </g>
        );
      })}
      <text x={20} y={220} fontSize="13" fill={muted}>
        Bet sized when the model&apos;s edge over the market exceeds a threshold
      </text>
      <defs>
        <marker id="arrow2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" fill={faint} />
        </marker>
      </defs>
    </svg>
  );
}
