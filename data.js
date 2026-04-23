// Static fixtures for the Nocturne Atlas demo dashboard.
window.NA_DATA = {
  counts: [
    { label: '24 Bus', active: true },
    { label: '100 Taxi' },
    { label: '12 Trains' },
    { label: '13 Trams' },
  ],
  vehicles: [
    { id: 'Bus 6023',  ts: '08.03.2026, 02:37:53 AM', code: 'L · 45623', status: 'online',  battery: null, kind: 'bus' },
    { id: 'Bus 4120',  ts: '10.03.2026, 11:22:18',    code: 'R · 31564', status: 'online',  battery: null, kind: 'bus' },
    { id: 'Bus 2209',  ts: '10.03.2026, 11:25:40',    code: 'L · 34654', status: 'online',  battery: null, kind: 'bus' },
    { id: 'E-Bus 07',  ts: '10.03.2026, 11:23:12',    code: 'E · 07',     status: 'online',  battery: 72,   kind: 'ebus' },
  ],
  alerts: {
    capacity: [
      { count: 2, title: '~180 passengers left behind', ago: '4m ago', color: '#e85d4a',
        stations: [
          { name: 'Central Station',   waiting: 115 },
          { name: 'University Campus', waiting: 65 },
        ],
        recommend: 'Dispatching reserve E-Bus',
      },
    ],
    schedule: [
      { count: 1, title: 'Bus 4120 is 15 mins behind schedule', ago: '12m ago', color: '#e85d4a' },
    ],
  },
  scheduleOffset: {
    average: '±2.5',
    unit: 'min',
    routes: ['L1', 'L12', 'L14', 'L15', 'L24'],
    rows: [
      { bus: 'L · 45623', values: ['-2min', '+1min',   '+1.5min', '-1min',   '-1min'] },
      { bus: 'L · 34654', values: ['-1min', '-2min',   '+2min',   '-2.5min', '+2min'] },
    ],
  },
  passengerVolume: {
    total: '142,580',
    dim:   '',
    suffix: 'today',
    buckets: [
      { value: '55k', delta: '-0%',  color: '#d8dadd' },
      { value: '57k', delta: '-8%',  color: '#e37b3a' },
      { value: '56k', delta: '+6%',  color: '#d8dadd' },
      { value: '55k', delta: '-0%',  color: '#d8dadd' },
      { value: '52k', delta: '-12%', color: '#e37b3a' },
      { value: '55k', delta: '-0%',  color: '#d8dadd' },
    ],
  },
  efficiency: {
    value: '78.3',
    unit: '%',
    target: '>80%',
    series: [120,115,100,80,60,52,38,60,55,65,58,50,38,48,60,65,55,50,45,48],
    markers: [{ x: 7, ember: false }, { x: 12, ember: false }],
    emberMarkers: [{ x: 2 }],
  },
  tabs: ['Live Map','Fleet','Routes','Analytics','Maintenance','Incidents','Crew'],
};
