function PassengerVolume({ data }) {
  const total = data.total;
  const [head, tail] = total.includes(',') ? [total.split(',')[0]+',', total.split(',')[1]] : [total, ''];
  return (
    <div className="na-pv-card">
      <div className="na-pv-hd">
        <div className="na-pv-title">Live Passenger Volume</div>
        <Icon name="arrowUR" size={16} style={{color:'var(--na-fg-3)'}}/>
      </div>
      <div className="na-pv-hero">
        <span className="na-pv-n">{head}<span className="na-digits-dim">{tail}</span></span>
        <span className="na-pv-unit">{data.suffix}</span>
      </div>
      <div className="na-pv-strip">
        {data.buckets.map((b, i) => (
          <div key={i} className="na-pv-bucket">
            <SparkBar ember={b.color === '#e37b3a'}/>
            <div className="na-pv-baseline" style={{background: b.color}}/>
            <div className="na-pv-val" style={{color: b.color}}>{b.value}</div>
            <div className="na-pv-delta" style={{color: b.color === '#e37b3a' ? '#e37b3a' : 'var(--na-fg-3)'}}>{b.delta}</div>
          </div>
        ))}
        <div className="na-pv-axis">
          <span>60k</span><span>55k</span><span>50k</span><span>45k</span>
        </div>
      </div>
    </div>
  );
}

function SparkBar({ ember }) {
  const color = ember ? "rgba(227,123,58,0.65)" : "rgba(216,218,221,0.4)";
  const d = "M0 28 L6 20 L10 30 L14 18 L20 32 L26 14 L32 28 L36 20 L42 34 L48 18 L54 28 L60 22 L66 32 L72 16 L78 28 L84 20 L90 30 L96 24 L100 28";
  return (
    <svg viewBox="0 0 100 40" className="na-pv-spark" preserveAspectRatio="none">
      <path d={d} fill="none" stroke={color} strokeWidth="1"/>
    </svg>
  );
}

Object.assign(window, { PassengerVolume });
