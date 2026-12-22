import React, { useState } from 'react'

const timetable = {
  Mon: [
    { name: 'Math', start: 9, end: 10 },
    { name: 'Physics', start: 11, end: 12 },
    { name: 'Lab', start: 14, end: 16 },
  ],
  Tue: [
    { name: 'Chemistry', start: 9, end: 10 },
    { name: 'English', start: 11, end: 12 },
  ],
  Wed: [
    { name: 'Math', start: 9, end: 10 },
    { name: 'CS', start: 14, end: 16 },
  ],
  Thu: [
    { name: 'Physics', start: 9, end: 10 },
    { name: 'Lab', start: 11, end: 13 },
  ],
  Fri: [
    { name: 'English', start: 9, end: 10 },
    { name: 'CS', start: 11, end: 12 },
  ],
}

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const hours = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]
const TOTAL_HOURS = 10

function TimetableGrid() {
  return (
    <div style={{ overflowX: 'auto', padding: '8px 0' }}>
      <div style={{ minWidth: 340 }}>
        <div style={{ display: 'flex', marginLeft: 36, marginBottom: 4 }}>
          {hours.map(h => (
            <div key={h} style={{ flex: 1, fontSize: 9, color: '#6b5b8a', textAlign: 'center' }}>{h}</div>
          ))}
        </div>
        {days.map(day => {
          const slots = timetable[day] || []
          return (
            <div key={day} style={{ display: 'flex', alignItems: 'center', marginBottom: 6 }}>
              <div style={{ width: 36, fontSize: 11, color: '#6b5b8a', fontWeight: 600 }}>{day}</div>
              <div style={{ flex: 1, height: 28, background: 'rgba(249,115,22,0.08)', borderRadius: 6, position: 'relative', border: '1px solid rgba(249,115,22,0.15)' }}>
                {slots.map((slot, i) => {
                  const left = ((slot.start - 8) / TOTAL_HOURS) * 100
                  const width = ((slot.end - slot.start) / TOTAL_HOURS) * 100
                  return (
                    <div key={i} style={{
                      position: 'absolute', left: `${left}%`, width: `${width}%`,
                      top: 2, bottom: 2, background: '#7c3aed', borderRadius: 4,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 9, color: '#fff', fontWeight: 600, overflow: 'hidden', whiteSpace: 'nowrap',
                    }}>{slot.name}</div>
                  )
                })}
              </div>
            </div>
          )
        })}
        <div style={{ display: 'flex', gap: 12, marginTop: 10, marginLeft: 36 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 10, height: 10, background: '#7c3aed', borderRadius: 2 }} />
            <span style={{ fontSize: 10, color: '#6b5b8a' }}>Class</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 10, height: 10, background: 'rgba(249,115,22,0.3)', borderRadius: 2 }} />
            <span style={{ fontSize: 10, color: '#6b5b8a' }}>Free slot</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(1)

  const s = {
    container: {
      minHeight: '100vh',
      background: '#f4f0ff',
      display: 'flex',
      flexDirection: 'column',
      padding: '0 20px',
    },
  }

  if (step === 1) {
    return (
      <div style={{ ...s.container, alignItems: 'center', justifyContent: 'center', gap: 32 }}>
        <div style={{
          width: 100, height: 100, borderRadius: '50%',
          background: 'linear-gradient(135deg, #7c3aed, #9d5ff5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 28, fontWeight: 800, color: '#fff',
          boxShadow: '0 8px 32px rgba(124,58,237,0.35)',
        }}>KIN</div>

        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 48, fontWeight: 900, color: '#1a0a3c', letterSpacing: -2 }}>
            Ki<span style={{ color: '#f97316' }}>NEO</span>
          </div>
          <p style={{ color: '#6b5b8a', fontSize: 15, marginTop: 10, lineHeight: 1.6 }}>
            An AI fitness companion built<br />around your timetable
          </p>
        </div>

        <div style={{ width: '100%', maxWidth: 340 }}>
          <button className="btn-orange" onClick={() => setStep(2)}>Get Started</button>
        </div>

        <p style={{ color: '#9d8cba', fontSize: 12 }}>Designed for college students 🎓</p>
      </div>
    )
  }

  if (step === 2) {
    const field = (label, value, extra) => (
      <div style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 11, color: '#6b5b8a', marginBottom: 4, fontWeight: 600 }}>{label}</div>
        <div style={{
          background: '#fff', border: '1px solid #e2d9f3', borderRadius: 10,
          padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          boxShadow: '0 1px 4px rgba(124,58,237,0.06)',
        }}>
          <span style={{ color: '#1a0a3c', fontSize: 15, fontWeight: 500 }}>{value}</span>
          {extra && <span style={{ color: '#9d8cba', fontSize: 12 }}>{extra}</span>}
        </div>
      </div>
    )

    return (
      <div style={{ ...s.container, paddingTop: 60 }}>
        <div style={{ marginBottom: 28 }}>
          <div style={{ color: '#6b5b8a', fontSize: 13, marginBottom: 4 }}>Step 2 of 3</div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1a0a3c' }}>Tell us about you</h1>
          <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
            {[1,2,3].map(i => (
              <div key={i} style={{
                flex: 1, height: 4, borderRadius: 2,
                background: i <= 2 ? '#7c3aed' : '#e2d9f3',
              }} />
            ))}
          </div>
        </div>

        {field('Name', 'Ubaid Siraj')}
        {field('Age', '19 years')}
        {field('Height', '175 cm')}
        {field('Weight', '68 kg')}
        {field('Goal', 'Lose fat, build muscle', '▾')}
        {field('Activity Level', 'Beginner', '▾')}

        <div style={{
          background: 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(157,95,245,0.06))',
          border: '1px solid rgba(124,58,237,0.25)',
          borderRadius: 14, padding: 16, marginTop: 8, marginBottom: 24,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div>
            <div style={{ fontSize: 12, color: '#6b5b8a' }}>Calculated BMI</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#1a0a3c' }}>22.2</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span className="badge badge-green">✓ Normal</span>
            <div style={{ fontSize: 11, color: '#6b5b8a', marginTop: 4 }}>Healthy range</div>
          </div>
        </div>

        <button className="btn-orange" onClick={() => setStep(3)}>Continue →</button>
      </div>
    )
  }

  if (step === 3) {
    return (
      <div style={{ ...s.container, paddingTop: 60, paddingBottom: 32 }}>
        <div style={{ marginBottom: 24 }}>
          <div style={{ color: '#6b5b8a', fontSize: 13, marginBottom: 4 }}>Step 3 of 3</div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1a0a3c' }}>Your weekly timetable</h1>
          <p style={{ color: '#6b5b8a', fontSize: 13, marginTop: 6 }}>KiNEO plans workouts in your free slots</p>
          <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
            {[1,2,3].map(i => (
              <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: '#7c3aed' }} />
            ))}
          </div>
        </div>

        <div style={{
          background: '#fff', border: '1px solid #e2d9f3',
          borderRadius: 16, padding: 16, marginBottom: 20,
          boxShadow: '0 2px 10px rgba(124,58,237,0.08)',
        }}>
          <TimetableGrid />
        </div>

        <div style={{
          background: 'rgba(249,115,22,0.07)', border: '1px solid rgba(249,115,22,0.25)',
          borderRadius: 12, padding: 12, marginBottom: 24,
        }}>
          <div style={{ fontSize: 13, color: '#c2410c', fontWeight: 600 }}>⚡ KiNEO found 3 free slots today</div>
          <div style={{ fontSize: 12, color: '#6b5b8a', marginTop: 4 }}>
            10–11 AM, 1–2 PM, 4–5 PM — perfect for quick sessions!
          </div>
        </div>

        <button className="btn-orange" onClick={onComplete}>🚀 Start KiNEO</button>
      </div>
    )
  }

  return null
}
