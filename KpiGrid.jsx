function FilterChips({ items }) {
  return (
    <div className="na-chips">
      {items.map((c, i) => (
        <span key={i} className={"na-chip " + (c.active ? "on" : "")}>{c.label}</span>
      ))}
    </div>
  );
}

function KpiGrid({ counts, efficiency }) {
  return (
    <div className="na-kpi-wrap">
      <FilterChips items={counts} />
      <div className="na-kpi-grid">
        <div className="na-kpi">
          <div className="na-kpi-hd">
            <span className="na-kpi-label">
              <span className="na-dot na-dot-ok"><Icon name="check" size={11}/></span>
              Online
            </span>
          </div>
          <div className="na-kpi-n">12</div>
        </div>
        <div className="na-kpi">
          <div className="na-kpi-hd">
            <span className="na-kpi-label">
              <span className="na-dot na-dot-err"><Icon name="warning" size={11}/></span>
              Offline
            </span>
          </div>
          <div className="na-kpi-n">4</div>
        </div>
      </div>

      <EfficiencyCard efficiency={efficiency} />
    </div>
  );
}

function EfficiencyCard({ efficiency }) {
  const { value, unit, target, series, emberMarkers } = efficiency;
  const W = 600, H = 150;
  const max = 140, min = 0;
  const pts = series.map((v, i) => [ (i / (series.length - 1)) * W, H - ((v - min) / (max - min)) * H * 0.8 - 10 ]);
  const path = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  return (
    <div className="na-kpi na-kpi-wide">
      <div className="na-kpi-hd">
        <span className="na-kpi-label">Operational Efficiency</span>
        <Icon name="arrowUR" size={16} style={{color:'var(--na-fg-3)'}}/>
      </div>
      <div className="na-kpi-n">
        {value}<span className="na-unit" style={{fontSize:18,marginLeft:4,color:'var(--na-fg-3)'}}>{unit}</span>
      </div>
      <div className="na-kpi-sub">Target:</div>
      <svg className="na-chart" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        <g stroke="rgba(255,255,255,0.06)" strokeDasharray="3 4" fill="none">
          {[20, 50, 80, 110].map(y => <line key={y} x1="0" y1={y} x2={W} y2={y}/>)}
        </g>
        <rect x="0" y="15" width={W} height="30" fill="rgba(255,255,255,0.02)"/>
        <path d={path} fill="none" stroke="rgba(216,218,221,0.92)" strokeWidth="1.3" strokeLinejoin="round"/>
        <path d="M10,118 L35,116 L55,124 L75,120 L95,128 L115,124"
              fill="none" stroke="#e37b3a" strokeWidth="1.3"/>
        <circle cx="55" cy="124" r="2.6" fill="#e37b3a"/>
        {pts.filter((_,i) => emberMarkers.some(m => m.x === i)).map((p,i) => null)}
        <circle cx={pts[7][0]} cy={pts[7][1]} r="3" fill="#f4f5f6"/>
        <circle cx={pts[12][0]} cy={pts[12][1]} r="3" fill="#f4f5f6"/>
        <g fontFamily="Inter Tight" fontSize="10" fill="rgba(157,161,168,0.85)" textAnchor="end">
          <text x={W-4} y="12">{target}</text>
          <text x={W-4} y="24">100%</text>
          <text x={W-4} y="54">75%</text>
          <text x={W-4} y="84">50%</text>
          <text x={W-4} y="114">25%</text>
        </g>
      </svg>
      <div className="na-chart-axis">
        <span>06:00</span><span>09:00</span><span>12:00</span><span>15:00</span><span>18:00</span><span>21:00</span>
      </div>
    </div>
  );
}

Object.assign(window, { KpiGrid });
