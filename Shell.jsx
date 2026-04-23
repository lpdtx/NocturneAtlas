function Shell({ tabs, active, onSelect, countBadge = 2 }) {
  return (
    <div className="na-shell">
      <div className="na-shell-left">
        <div className="na-logo"><Icon name="logo" size={28}/></div>
        <nav className="na-tabs">
          {tabs.map(t => (
            <button key={t}
              className={"na-tab " + (t === active ? "on" : "")}
              onClick={() => onSelect && onSelect(t)}>{t}</button>
          ))}
        </nav>
      </div>
      <div className="na-shell-right">
        <div className="na-search">
          <Icon name="search" size={16} />
          <input placeholder="Search" />
          <span className="kbd">Ctrl+Shift+F</span>
        </div>
        <button className="na-iconbtn"><Icon name="wifi" size={18}/></button>
        <button className="na-iconbtn"><Icon name="headset" size={18}/></button>
        <button className="na-iconbtn na-bell">
          <Icon name="bell" size={18}/>
          {countBadge ? <span className="na-badge">{countBadge}</span> : null}
        </button>
        <div className="na-avatar"/>
      </div>
    </div>
  );
}
Object.assign(window, { Shell });
