import React, { useState } from 'react'

const waistData = [84, 83.5, 83, 82.5]
const pushupData = [8, 12, 15, 18]
const weightData = [70, 69.5, 69, 68]

function LineChart({ data, color, label }) {
  const W = 280, H = 100
  const minV = Math.min(...data) - 1
  const maxV = Math.max(...data) + 1
  const pts = data.map((v, i) => {
    const x = 20 + (i / (data.length - 1)) * (W - 40)
    const y = H - 20 - ((v - minV) / (maxV - minV)) * (H - 40)
    return [x, y]
  })
  const polyline = pts.map(p => p.join(',')).join(' ')

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id={`lg-${label}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.18" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={`${pts[0][0]},${H - 20} ${polyline} ${pts[pts.length-1][0]},${H - 20}`}
        fill={`url(#lg-${label})`}
      />
      <polyline points={polyline} fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={5} fill={color} stroke="#fff" strokeWidth={2} />
          <text x={x} y={y - 9} fontSize={9} fill={color} textAnchor="middle" fontWeight="700">{data[i]}</text>
          <text x={x} y={H - 4} fontSize={9} fill="#6b5b8a" textAnchor="middle">W{i + 1}</text>
        </g>
      ))}
    </svg>
  )
}

export default function ProgressScreen({ onNavigate }) {
  const [tab, setTab] = useState('summary')

  return (
    <div className="slide-up">
      <div className="screen-header">
        <h1>Progress 📈</h1>
        <p>4-week body & fitness trends</p>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'summary' ? 'active' : ''}`} onClick={() => setTab('summary')}>Summary</button>
        <button className={`tab-btn ${tab === 'charts' ? 'active' : ''}`} onClick={() => setTab('charts')}>Charts</button>
        <button className={`tab-btn ${tab === 'log' ? 'active' : ''}`} onClick={() => setTab('log')}>Log</button>
      </div>

      <div style={{ padding: '0 16px' }}>

        {tab === 'summary' && (
          <>
            <div style={{
              background: 'linear-gradient(135deg, #7c3aed, #9d5ff5)',
              borderRadius: 20, padding: 20, marginBottom: 12,
            }}>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', fontWeight: 700, marginBottom: 10 }}>4-WEEK SNAPSHOT</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
                {[
                  { label: 'Waist', delta: '−1.5 cm', note: '84 → 82.5', icon: '📏' },
                  { label: 'Weight', delta: '−2.0 kg', note: '70 → 68', icon: '⚖️' },
                  { label: 'Push-ups', delta: '+10', note: '8 → 18 reps', icon: '💪' },
                ].map(s => (
                  <div key={s.label} style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 20, marginBottom: 4 }}>{s.icon}</div>
                    <div style={{ fontSize: 16, fontWeight: 900, color: '#fff' }}>{s.delta}</div>
                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>{s.label}</div>
                    <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', marginTop: 1 }}>{s.note}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#1a0a3c' }}>BMI Overview</div>
                <button onClick={() => onNavigate('bmi')} style={{
                  background: 'none', border: 'none', color: '#7c3aed', fontSize: 12, fontWeight: 700, cursor: 'pointer', padding: 0,
                }}>View Full →</button>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div>
                  <div style={{ fontSize: 36, fontWeight: 900, color: '#16a34a' }}>22.2</div>
                  <div style={{ fontSize: 12, color: '#6b5b8a' }}>175cm · 68kg</div>
                </div>
                <span className="badge badge-green" style={{ fontSize: 14, padding: '6px 14px' }}>✓ Normal</span>
              </div>
              <div style={{ display: 'flex', borderRadius: 6, overflow: 'hidden', height: 10 }}>
                <div style={{ flex: 18.5, background: '#3b82f6' }} />
                <div style={{ flex: 4.5, background: '#16a34a' }} />
                <div style={{ flex: 2, background: '#d97706' }} />
                <div style={{ flex: 5, background: '#dc2626' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: '#6b5b8a', marginTop: 4 }}>
                <span>&lt;18.5</span><span>18.5–22.9</span><span>23–24.9</span><span>≥25</span>
              </div>
            </div>

            <div className="card">
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 10, color: '#1a0a3c' }}>🧬 Body Composition Status</div>
              <div style={{
                background: 'rgba(22,163,74,0.08)', border: '1px solid rgba(22,163,74,0.25)',
                borderRadius: 12, padding: 12, marginBottom: 10,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 20 }}>✅</span>
                  <div style={{ fontSize: 15, fontWeight: 800, color: '#15803d' }}>Fat loss, muscle kept</div>
                </div>
                <div style={{ fontSize: 12, color: '#166534', lineHeight: 1.6 }}>
                  Waist is falling ↓ while push-up strength is rising ↑ — ideal body recomposition pattern.
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                {[
                  { label: 'Waist ↓', val: '82.5 cm', bg: 'rgba(22,163,74,0.08)', color: '#15803d' },
                  { label: 'Strength ↑', val: '18 reps', bg: 'rgba(124,58,237,0.08)', color: '#6d28d9' },
                  { label: 'WHR ✓', val: '0.47', bg: 'rgba(22,163,74,0.08)', color: '#15803d' },
                ].map(m => (
                  <div key={m.label} style={{ flex: 1, textAlign: 'center', padding: '8px', background: m.bg, borderRadius: 10 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: m.color }}>{m.label}</div>
                    <div style={{ fontSize: 10, color: '#6b5b8a', marginTop: 2 }}>{m.val}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12, color: '#1a0a3c' }}>This Week</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {[
                  { label: 'Workouts done', value: '4/5', color: '#7c3aed', icon: '💪' },
                  { label: 'Calories burned', value: '1,240', color: '#f97316', icon: '🔥' },
                  { label: 'Active minutes', value: '85 min', color: '#16a34a', icon: '⚡' },
                  { label: 'Consistency', value: '80%', color: '#1d4ed8', icon: '📅' },
                ].map(s => (
                  <div key={s.label} style={{
                    padding: 12, background: '#f4f0ff', borderRadius: 12,
                    display: 'flex', alignItems: 'center', gap: 10,
                  }}>
                    <span style={{ fontSize: 20 }}>{s.icon}</span>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 800, color: s.color }}>{s.value}</div>
                      <div style={{ fontSize: 10, color: '#6b5b8a' }}>{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {tab === 'charts' && (
          <>
            {[
              { title: 'Waist Circumference (cm)', data: waistData, color: '#7c3aed', label: 'waist', badge: '↓ −1.5 cm', badgeClass: 'badge-purple' },
              { title: 'Push-up Max (reps)', data: pushupData, color: '#f97316', label: 'pushups', badge: '↑ +10', badgeClass: 'badge-orange' },
              { title: 'Weight (kg)', data: weightData, color: '#16a34a', label: 'weight', badge: '↓ −2.0 kg', badgeClass: 'badge-green' },
            ].map(chart => (
              <div key={chart.label} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#1a0a3c' }}>{chart.title}</div>
                  <span className={`badge ${chart.badgeClass}`}>{chart.badge}</span>
                </div>
                <LineChart data={chart.data} color={chart.color} label={chart.label} />
              </div>
            ))}
            <button onClick={() => onNavigate('bmi')} className="btn-purple" style={{ width: '100%', marginBottom: 12 }}>
              🧬 Full BMI & Body Analysis →
            </button>
          </>
        )}

        {tab === 'log' && (
          <>
            <div style={{ fontSize: 12, color: '#6b5b8a', marginBottom: 14 }}>4-week measurement history</div>
            {[
              { week: 'Week 4 · Dec 15', waist: '82.5 cm', weight: '68.0 kg', pushups: 18, tag: 'current' },
              { week: 'Week 3 · Dec 8',  waist: '83.0 cm', weight: '69.0 kg', pushups: 15, tag: '' },
              { week: 'Week 2 · Dec 1',  waist: '83.5 cm', weight: '69.5 kg', pushups: 12, tag: '' },
              { week: 'Week 1 · Nov 24', waist: '84.0 cm', weight: '70.0 kg', pushups: 8,  tag: 'start' },
            ].map((entry, i) => (
              <div key={i} className="card" style={{
                borderColor: entry.tag === 'current' ? 'rgba(22,163,74,0.4)' : entry.tag === 'start' ? 'rgba(124,58,237,0.3)' : '#e2d9f3',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#1a0a3c' }}>{entry.week}</div>
                  {entry.tag === 'current' && <span className="badge badge-green">Latest</span>}
                  {entry.tag === 'start' && <span className="badge badge-purple">Start</span>}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                  {[
                    { label: 'Waist', value: entry.waist },
                    { label: 'Weight', value: entry.weight },
                    { label: 'Push-ups', value: `${entry.pushups} reps` },
                  ].map(m => (
                    <div key={m.label} style={{ textAlign: 'center', padding: '8px', background: '#f4f0ff', borderRadius: 8 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#1a0a3c' }}>{m.value}</div>
                      <div style={{ fontSize: 10, color: '#6b5b8a', marginTop: 2 }}>{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </>
        )}

      </div>
    </div>
  )
}
