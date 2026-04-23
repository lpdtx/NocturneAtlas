function AlertStack({ alerts }) {
  const [open, setOpen] = React.useState(true);
  const [expanded, setExpanded] = React.useState(0);
  return (
    <div className="na-alert-panel">
      <div className="na-alert-hd" onClick={() => setOpen(!open)}>
        <span>Warning</span>
        <Icon name={open ? 'chevUp' : 'chevDown'} size={16}/>
      </div>
      {open && (
        <div>
          <div className="na-alert-group">
            <div className="na-alert-group-hd">
              <Icon name="bus" size={16}/> Capacity Issues <span className="na-dim">({alerts.capacity.length} lines)</span>
            </div>
            {alerts.capacity.map((a, i) => (
              <div key={i} className="na-alert-item">
                <div className="na-alert-row" onClick={() => setExpanded(expanded === i ? -1 : i)}>
                  <span className="na-badge-red">{a.count}</span>
                  <div className="na-alert-body">
                    <div className="na-alert-ttl">{a.title}</div>
                    <div className="na-alert-ago">{a.ago}</div>
                  </div>
                  <Icon name={expanded === i ? 'chevUp' : 'chevDown'} size={14} style={{color:'var(--na-fg-2)'}}/>
                </div>
                {expanded === i && (
                  <div className="na-alert-detail">
                    <div className="na-alert-sublbl">Affected stations:</div>
                    {a.stations.map((s, j) => (
                      <div key={j} className="na-alert-station">
                        <div>{s.name}</div>
                        <div className="na-alert-ago">{s.waiting} passengers waiting</div>
                      </div>
                    ))}
                    <div className="na-alert-rec">
                      <Icon name="dispatch" size={16}/>
                      <div>
                        <div className="na-alert-ttl">Recommend</div>
                        <div className="na-alert-ago">{a.recommend}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="na-alert-group">
            <div className="na-alert-group-hd">
              <Icon name="clock" size={16}/> Schedule Deviations <span className="na-dim">(Route 14)</span>
            </div>
            {alerts.schedule.map((a, i) => (
              <div key={i} className="na-alert-item">
                <div className="na-alert-row">
                  <span className="na-badge-red">{a.count}</span>
                  <div className="na-alert-body">
                    <div className="na-alert-ttl">{a.title}</div>
                    <div className="na-alert-ago">{a.ago}</div>
                  </div>
                  <Icon name="chevDown" size={14} style={{color:'var(--na-fg-2)'}}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
Object.assign(window, { AlertStack });
