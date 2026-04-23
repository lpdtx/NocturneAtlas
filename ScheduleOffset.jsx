function ScheduleOffset({ data }) {
  return (
    <div className="na-so-card">
      <div className="na-so-ctrls">
        <button className="na-iconbtn na-iconbtn-round"><Icon name="plus" size={14}/></button>
        <button className="na-iconbtn na-iconbtn-round"><Icon name="target" size={14}/></button>
        <button className="na-iconbtn na-iconbtn-round"><Icon name="minus" size={14}/></button>
      </div>
      <div className="na-so-hd">
        <div>
          <div className="na-so-title">Schedule Offset <Icon name="arrowUR" size={14} style={{color:'var(--na-fg-3)', marginLeft:6}}/></div>
          <div className="na-so-avg">
            <span className="na-display-sm">±2.5</span>
            <span style={{fontSize:22, color:'var(--na-fg-3)', marginLeft:6}}>min</span>
            <span style={{fontSize:12, color:'var(--na-fg-3)', marginLeft:12}}>Average variance</span>
          </div>
        </div>
      </div>
      <div className="na-so-table">
        <div className="na-so-head">
          <div>Route number</div>
          {data.routes.map(r => <div key={r}>{r}</div>)}
        </div>
        {data.rows.map((row, i) => (
          <div key={i} className="na-so-row">
            <div className="na-so-bus">
              <span className="na-so-tag">L</span>
              <span className="na-mono na-dim">{row.bus.split(' · ')[1]}</span>
            </div>
            {row.values.map((v, j) => {
              const ember = v.startsWith('+');
              return (
                <div key={j} className={"na-so-cell " + (ember ? "ember" : "")}>
                  <Sparkline ember={ember}/>
                  <span>{ember ? <Icon name="clock" size={11}/> : null}{v}</span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function Sparkline({ ember }) {
  return (
    <svg viewBox="0 0 60 16" className="na-so-spark">
      <path d="M0 10 L4 8 L8 11 L12 9 L16 5 L20 8 L24 11 L28 6 L32 12 L36 8 L40 5 L44 10 L48 8 L52 11 L56 7 L60 9"
            fill="none"
            stroke={ember ? "rgba(227,123,58,0.7)" : "rgba(216,218,221,0.45)"}
            strokeWidth="1"/>
    </svg>
  );
}

Object.assign(window, { ScheduleOffset });
