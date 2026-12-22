import React, { useState } from 'react'

const weeklyData = [
  { week: 'W1', waist: 84.0, weight: 70.0, pushups: 8 },
  { week: 'W2', waist: 83.5, weight: 69.5, pushups: 12 },
  { week: 'W3', waist: 83.0, weight: 69.0, pushups: 15 },
  { week: 'W4', waist: 82.5, weight: 68.0, pushups: 18 },
]

function MiniLineChart({ data, color, label }) {
  const W = 260, H = 70
  const values = data.map(d => d[label])
  const minV = Math.min(...values) - 0.5
  const maxV = Math.max(...values) + 0.5
  const pts = values.map((v, i) => {
    const x = 16 + (i / (values.length - 1)) * (W - 32)
    const y = H - 14 - ((v - minV) / (maxV - minV)) * (H - 28)
    return [x, y]
  })
  const polyline = pts.map(p => p.join(',')).join(' ')

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id={`gc-${label}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.15" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`${pts[0][0]},${H - 14} ${polyline} ${pts[pts.length-1][0]},${H - 14}`} fill={`url(#gc-${label})`} />
      <polyline points={polyline} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={4} fill={color} stroke="#fff" strokeWidth={2} />
          <text x={x} y={y - 7} fontSize={9} fill={color} textAnchor="middle" fontWeight="600">{values[i]}</text>
          <text x={x} y={H - 2} fontSize={8} fill="#6b5b8a" textAnchor="middle">{data[i].week}</text>
        </g>
      ))}
    </svg>
  )
}

export default function BMIScreen({ onNavigate }) {
  const [inputWeight, setInputWeight] = useState(68)
  const [inputHeight, setInputHeight] = useState(175)
  const [inputWaist, setInputWaist] = useState(82.5)
  const [tab, setTab] = useState('overview')

  const bmi = (inputWeight / ((inputHeight / 100) ** 2)).toFixed(1)
  const bmiNum = parseFloat(bmi)
  const whr = (inputWaist / inputHeight).toFixed(2)

  const getBMICat = b => {
    if (b < 18.5) return { label: 'Underweight', color: '#1d4ed8', bg: 'rgba(29,78,216,0.08)' }
    if (b < 23)   return { label: 'Normal',      color: '#16a34a', bg: 'rgba(22,163,74,0.08)' }
    if (b < 25)   return { label: 'Overweight',  color: '#d97706', bg: 'rgba(217,119,6,0.08)' }
    return               { label: 'Obese',        color: '#dc2626', bg: 'rgba(220,38,38,0.08)' }
  }
  const cat = getBMICat(bmiNum)

  const waistTrend = weeklyData[3].waist < weeklyData[0].waist ? 'falling' : 'rising'
  const strengthTrend = weeklyData[3].pushups > weeklyData[0].pushups ? 'rising' : 'falling'

  const bodyStatus = (() => {
    if (waistTrend === 'falling' && strengthTrend === 'rising')
      return { label: 'Fat loss, muscle kept', emoji: '✅', color: '#16a34a', desc: "Waist is shrinking while strength is rising — this is the ideal outcome." }
    if (strengthTrend === 'rising')
      return { label: 'Getting stronger', emoji: '💪', color: '#7c3aed', desc: "Strength is going up. Keep tracking waist to confirm fat loss." }
    return { label: 'Possible fat gain', emoji: '⚠️', color: '#d97706', desc: "Review your diet and training intensity." }
  })()

  return (
    <div className="slide-up">
      <div style={{ padding: '20px 16px 12px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={() => onNavigate('home')} style={{ background: 'none', border: 'none', color: '#6b5b8a', fontSize: 22, cursor: 'pointer', padding: 0 }}>←</button>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 800, color: '#1a0a3c' }}>BMI & Body Composition</h1>
          <p style={{ fontSize: 12, color: '#6b5b8a' }}>Fat vs Muscle — 4-week tracking</p>
        </div>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'overview' ? 'active' : ''}`} onClick={() => setTab('overview')}>Overview</button>
        <button className={`tab-btn ${tab === 'calculator' ? 'active' : ''}`} onClick={() => setTab('calculator')}>Calculator</button>
        <button className={`tab-btn ${tab === 'trends' ? 'active' : ''}`} onClick={() => setTab('trends')}>Trends</button>
      </div>

      <div style={{ padding: '0 16px' }}>

        {tab === 'overview' && (
          <>
            {/* BMI hero */}
            <div style={{
              background: `linear-gradient(135deg, ${cat.bg.replace('0.08', '0.5')}, ${cat.bg})`,
              border: `1.5px solid ${cat.color}44`,
              borderRadius: 20, padding: 20, marginBottom: 12,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 11, color: '#6b5b8a', fontWeight: 600 }}>YOUR BMI</div>
                  <div style={{ fontSize: 52, fontWeight: 900, color: cat.color, lineHeight: 1 }}>{bmi}</div>
                  <div style={{ fontSize: 12, color: '#6b5b8a', marginTop: 4 }}>175cm · 68kg</div>
                </div>
                <div style={{ background: '#fff', border: `1px solid ${cat.color}33`, borderRadius: 12, padding: '8px 14px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                  <div style={{ fontSize: 20 }}>{cat.label === 'Normal' ? '✅' : '⚠️'}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: cat.color, marginTop: 2 }}>{cat.label}</div>
                </div>
              </div>
              <div style={{ position: 'relative', marginBottom: 10 }}>
                <div style={{ display: 'flex', borderRadius: 8, overflow: 'hidden', height: 14 }}>
                  <div style={{ flex: 18.5, background: '#3b82f6' }} />
                  <div style={{ flex: 4.5, background: '#16a34a' }} />
                  <div style={{ flex: 2, background: '#d97706' }} />
                  <div style={{ flex: 5, background: '#dc2626' }} />
                </div>
                <div style={{
                  position: 'absolute',
                  left: `${Math.min(Math.max(((bmiNum - 10) / 20) * 100, 2), 98)}%`,
                  top: -4, width: 4, height: 22,
                  background: '#1a0a3c', borderRadius: 2, transform: 'translateX(-50%)',
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: '#6b5b8a' }}>
                <span>&lt;18.5</span><span>18.5–22.9</span><span>23–24.9</span><span>≥25</span>
              </div>
            </div>

            {/* Fat vs Muscle */}
            <div className="card">
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, color: '#1a0a3c' }}>🧬 Fat or Muscle?</div>
              <p style={{ fontSize: 12, color: '#6b5b8a', lineHeight: 1.6, marginBottom: 14 }}>
                BMI can't tell fat from muscle. KiNEO tracks <strong style={{ color: '#1a0a3c' }}>waist + strength trends</strong> together over 4–8 weeks.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
                {[
                  { icon: '📏', title: 'Waist', value: '82.5 cm', trend: '↓ Falling', color: '#16a34a', note: 'Fat indicator' },
                  { icon: '💪', title: 'Strength', value: '18 reps', trend: '↑ Rising', color: '#7c3aed', note: 'Muscle indicator' },
                ].map(m => (
                  <div key={m.title} style={{ background: '#f4f0ff', border: '1px solid #e2d9f3', borderRadius: 12, padding: 12, textAlign: 'center' }}>
                    <div style={{ fontSize: 20, marginBottom: 4 }}>{m.icon}</div>
                    <div style={{ fontSize: 11, color: '#6b5b8a' }}>{m.title}</div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: '#1a0a3c', marginTop: 2 }}>{m.value}</div>
                    <div style={{ fontSize: 12, color: m.color, fontWeight: 600, marginTop: 2 }}>{m.trend}</div>
                    <div style={{ fontSize: 10, color: '#9d8cba', marginTop: 1 }}>{m.note}</div>
                  </div>
                ))}
              </div>

              <div style={{ background: `${bodyStatus.color}10`, border: `1px solid ${bodyStatus.color}33`, borderRadius: 14, padding: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <span style={{ fontSize: 24 }}>{bodyStatus.emoji}</span>
                  <div style={{ fontSize: 15, fontWeight: 800, color: bodyStatus.color }}>{bodyStatus.label}</div>
                </div>
                <p style={{ fontSize: 13, color: '#3a2060', lineHeight: 1.6 }}>{bodyStatus.desc}</p>
              </div>
            </div>

            {/* Reference table */}
            <div className="card">
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: '#1a0a3c' }}>📊 How to Read Trends</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11 }}>
                <thead>
                  <tr style={{ background: '#f4f0ff' }}>
                    {['Waist', 'Strength', 'What it means'].map(h => (
                      <th key={h} style={{ padding: '8px 10px', color: '#6b5b8a', fontWeight: 700, textAlign: 'left', fontSize: 10 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['↓ Falling', '→/↑ Steady/Rising', '✅ Fat loss, muscle kept', true],
                    ['→ Steady', '↑ Rising', '💪 Getting stronger', false],
                    ['↑ Rising', '→/↓', '⚠️ Possible fat gain', false],
                    ['↓ Falling', '↓ Falling', '⚠️ Possible muscle loss', false],
                  ].map(([w, s, r, hi], i) => (
                    <tr key={i} style={{ background: hi ? 'rgba(22,163,74,0.05)' : 'transparent', borderTop: '1px solid #f0ebff' }}>
                      <td style={{ padding: '8px 10px', color: hi ? '#16a34a' : '#3a2060' }}>{w}</td>
                      <td style={{ padding: '8px 10px', color: hi ? '#16a34a' : '#3a2060' }}>{s}</td>
                      <td style={{ padding: '8px 10px', fontWeight: hi ? 700 : 400, color: hi ? '#16a34a' : '#3a2060' }}>{r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ fontSize: 10, color: '#9d8cba', marginTop: 10, fontStyle: 'italic' }}>
                * Waist-to-height ratio below 0.5 is healthy. Yours: {whr} ✓ &nbsp;·&nbsp; Estimates only, not medical advice.
              </div>
            </div>
          </>
        )}

        {tab === 'calculator' && (
          <>
            <div className="card">
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: '#1a0a3c' }}>BMI Calculator</div>
              {[
                { label: 'Weight (kg)', value: inputWeight, setter: setInputWeight, min: 30, max: 150 },
                { label: 'Height (cm)', value: inputHeight, setter: setInputHeight, min: 140, max: 220 },
                { label: 'Waist (cm)',  value: inputWaist,  setter: setInputWaist,  min: 50,  max: 120, step: 0.5 },
              ].map(f => (
                <div key={f.label} style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 12, color: '#6b5b8a', fontWeight: 600 }}>{f.label}</span>
                    <span style={{ fontSize: 14, fontWeight: 700, color: '#1a0a3c' }}>{f.value}</span>
                  </div>
                  <input type="range" min={f.min} max={f.max} step={f.step || 1} value={f.value}
                    onChange={e => f.setter(Number(e.target.value))}
                    style={{ width: '100%', accentColor: '#7c3aed', cursor: 'pointer' }} />
                </div>
              ))}
            </div>

            <div style={{ background: cat.bg, border: `1.5px solid ${cat.color}44`, borderRadius: 16, padding: 20, marginBottom: 12, textAlign: 'center' }}>
              <div style={{ fontSize: 11, color: '#6b5b8a', marginBottom: 4 }}>YOUR BMI</div>
              <div style={{ fontSize: 56, fontWeight: 900, color: cat.color }}>{bmi}</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: cat.color }}>{cat.label}</div>
              <div style={{ fontSize: 12, color: '#6b5b8a', marginTop: 8 }}>
                Waist-to-Height: <strong style={{ color: parseFloat(whr) < 0.5 ? '#16a34a' : '#d97706' }}>{whr}</strong>
                <span style={{ marginLeft: 4 }}>{parseFloat(whr) < 0.5 ? '✅ Healthy' : '⚠️ High'}</span>
              </div>
            </div>

            <div className="card">
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: '#1a0a3c' }}>Indian BMI Cut-offs</div>
              {[
                { range: '< 18.5',    label: 'Underweight', color: '#1d4ed8' },
                { range: '18.5–22.9', label: 'Normal',      color: '#16a34a' },
                { range: '23.0–24.9', label: 'Overweight',  color: '#d97706' },
                { range: '≥ 25.0',    label: 'Obese',       color: '#dc2626' },
              ].map(r => (
                <div key={r.range} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '8px 10px', borderRadius: 8, marginBottom: 4,
                  background: r.label === cat.label ? `${r.color}10` : 'transparent',
                }}>
                  <span style={{ fontSize: 13, color: '#3a2060' }}>{r.range}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: r.color }}>{r.label}</span>
                  {r.label === cat.label && <span style={{ fontSize: 11, color: r.color }}>← You</span>}
                </div>
              ))}
            </div>
          </>
        )}

        {tab === 'trends' && (
          <>
            {[
              { title: 'Waist (cm)', label: 'waist', color: '#7c3aed', badge: '↓ −1.5 cm', badgeClass: 'badge-purple' },
              { title: 'Push-ups (reps)', label: 'pushups', color: '#f97316', badge: '↑ +10 reps', badgeClass: 'badge-orange' },
              { title: 'Weight (kg)', label: 'weight', color: '#16a34a', badge: '↓ −2.0 kg', badgeClass: 'badge-green' },
            ].map(c => (
              <div key={c.label} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#1a0a3c' }}>{c.title}</div>
                  <span className={`badge ${c.badgeClass}`}>{c.badge}</span>
                </div>
                <MiniLineChart data={weeklyData} color={c.color} label={c.label} />
              </div>
            ))}

            <div style={{ background: 'rgba(22,163,74,0.08)', border: '1px solid rgba(22,163,74,0.25)', borderRadius: 16, padding: 16, marginBottom: 12 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#15803d', marginBottom: 8 }}>4-Week Summary ✅</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
                {[
                  { label: 'Waist', delta: '−1.5 cm', color: '#16a34a' },
                  { label: 'Weight', delta: '−2.0 kg', color: '#16a34a' },
                  { label: 'Push-ups', delta: '+10', color: '#7c3aed' },
                ].map(s => (
                  <div key={s.label} style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 15, fontWeight: 800, color: s.color }}>{s.delta}</div>
                    <div style={{ fontSize: 10, color: '#6b5b8a', marginTop: 2 }}>{s.label}</div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 12, color: '#166534', marginTop: 12, lineHeight: 1.6 }}>
                Waist falling + strength rising = <strong>Fat loss with muscle gain</strong>. Ideal body recomposition!
              </div>
            </div>
          </>
        )}

      </div>
    </div>
  )
}
