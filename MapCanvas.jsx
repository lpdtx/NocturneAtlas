function MapCanvas({ children, selectedVehicle }) {
  return (
    <div className="na-map">
      <div className="na-map-img"/>
      <div className="na-map-vignette"/>
      <h1 className="na-map-title">Traffic Management</h1>
      <div className="na-map-sub">
        <span className="na-seg">
          <Icon name="bus" size={14}/> {selectedVehicle || 'Bus 6023'}
          <Icon name="chevUp" size={14} style={{opacity:0.6}}/>
        </span>
        <span className="na-seg">
          <Icon name="layers" size={14}/> Map 2
        </span>
      </div>
      <svg className="na-map-svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
        <path d="M50 90 Q 200 120 280 220 T 420 340 T 600 420 T 780 500"
              stroke="#f4f5f6" strokeWidth="1.4" fill="none" strokeDasharray="0"/>
        <path d="M280 220 L 400 200 L 520 280 L 620 260"
              stroke="#f4f5f6" strokeWidth="1.2" fill="none" strokeDasharray="3 4"/>
        <circle cx="430" cy="330" r="60" stroke="rgba(255,255,255,0.35)" strokeWidth="1" fill="none" strokeDasharray="3 4"/>
        <g>
          <circle cx="430" cy="330" r="20" fill="rgba(18,20,22,0.7)" stroke="rgba(255,255,255,0.4)" strokeWidth="1"/>
          <path d="M425 324 L430 332 L435 324 Z" fill="#f4f5f6"/>
        </g>
        {[
          {x:140, y:80,  c:'#d8dadd'}, {x:310, y:160, c:'#4a7fd6'}, {x:260, y:230, c:'#e37b3a'},
          {x:610, y:430, c:'#d8dadd'}, {x:680, y:330, c:'#4a7fd6'}, {x:520, y:500, c:'#d8dadd'},
        ].map((p,i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="14" fill="rgba(18,20,22,0.65)" stroke="rgba(255,255,255,0.5)" strokeWidth="1"/>
            <circle cx={p.x} cy={p.y} r="3" fill={p.c}/>
          </g>
        ))}
      </svg>
      <GlassTooltip x="22%" y="62%">
        <div className="na-glass-hd">
          Passenger Load
          <Icon name="arrowUR" size={14} style={{color:'#d8dadd'}}/>
        </div>
        <div className="na-glass-sub">Next: Central Station</div>
        <div className="na-glass-num">87<span className="na-unit-l">%</span></div>
      </GlassTooltip>
      {children}
    </div>
  );
}

function GlassTooltip({ x, y, children }) {
  return (
    <div className="na-glass-tt" style={{ left: x, top: y }}>{children}</div>
  );
}

Object.assign(window, { MapCanvas, GlassTooltip });
