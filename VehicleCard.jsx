function VehicleCard({ vehicle, selected, onSelect }) {
  return (
    <button className={"na-vcard " + (selected ? "sel" : "")} onClick={onSelect}>
      <div className="na-vcard-hd">
        <div>
          <div className="na-vcard-ttl">{vehicle.id}</div>
          <div className="na-vcard-ts">{vehicle.ts}</div>
        </div>
        <Icon name="arrowUR" size={16} style={{color: 'var(--na-fg-3)'}}/>
      </div>
      <div className="na-vcard-illust">
        <BusIllustration kind={vehicle.kind}/>
        <span className="na-vcard-code">{vehicle.code}</span>
      </div>
      <div className="na-vcard-meta">
        <span className="na-pill na-pill-online">Online</span>
        <div className="na-vcard-icons">
          <span><Icon name="gps" size={13}/>GPS</span>
          <span><Icon name="lte" size={13}/>LTE</span>
        </div>
      </div>
      <div className="na-vcard-map">
        <svg viewBox="0 0 300 80" preserveAspectRatio="none">
          <defs>
            <pattern id={"g"+vehicle.id} width="22" height="22" patternUnits="userSpaceOnUse">
              <path d="M0,22 L22,0" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
              <path d="M-2,0 L24,26" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="300" height="80" fill={`url(#g${vehicle.id})`}/>
          <path d="M30 25 L110 25 L110 55 L250 55" stroke="#f4f5f6" strokeWidth="1.5" fill="none"/>
          <circle cx="30" cy="25" r="5" fill="#f4f5f6"/>
          <path d="M27 16 L27 22 L33 22 L33 16 Q33 12 30 12 Q27 12 27 16 Z" fill="#f4f5f6"/>
        </svg>
        <span className="na-vcard-tm na-vcard-tm-l">06AM</span>
        <span className="na-vcard-tm na-vcard-tm-r">11PM</span>
      </div>
    </button>
  );
}

function BusIllustration({ kind = 'bus' }) {
  const ember = kind === 'ebus';
  const stroke = ember ? 'rgba(227,123,58,0.9)' : 'rgba(216,218,221,0.82)';
  return (
    <svg className="na-bus-illust" viewBox="0 0 260 80" fill="none" stroke={stroke} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 55 L20 18 Q20 12 28 12 L230 12 Q240 12 240 22 L240 55 Z"/>
      <path d="M20 55 L240 55"/>
      <path d="M40 12 L40 48 M70 12 L70 48 M110 12 L110 48 M150 12 L150 48 M200 12 L200 48"/>
      <rect x="30" y="22" width="200" height="18"/>
      <circle cx="55" cy="62" r="7"/><circle cx="210" cy="62" r="7"/>
      {ember ? <path d="M245 26 L252 26 L252 36 L245 36 Z M247 22 L250 22 L250 26 L247 26 Z" fill={stroke}/> : null}
    </svg>
  );
}

Object.assign(window, { VehicleCard });
