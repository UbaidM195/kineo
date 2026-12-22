import React, { useState } from 'react'

const workouts = [
  { day: 'Mon', date: 'Dec 16', name: 'Morning Stretch', duration: '10 min', status: 'done' },
  { day: 'Tue', date: 'Dec 17', name: 'Push-up Circuit', duration: '15 min', status: 'done' },
  { day: 'Wed', date: 'Dec 18', name: 'Core & Abs', duration: '20 min', status: 'today' },
  { day: 'Thu', date: 'Dec 19', name: 'Lower Body', duration: '15 min', status: 'upcoming' },
  { day: 'Fri', date: 'Dec 20', name: 'Full Body Stretch', duration: '10 min', status: 'upcoming' },
  { day: 'Sat', date: 'Dec 21', name: 'Active Rest - Walk', duration: '30 min', status: 'upcoming' },
  { day: 'Sun', date: 'Dec 22', name: 'Rest Day', duration: null, status: 'rest' },
]

const wedExercises = [
  { name: 'Plank', sets: '3 × 30s', color: '#7c3aed' },
  { name: 'Crunches', sets: '3 × 15', color: '#9d5ff5' },
  { name: 'Leg Raises', sets: '3 × 10', color: '#7c3aed' },
  { name: 'Mountain Climbers', sets: '3 × 20s', color: '#9d5ff5' },
]

const meals = [
  { type: 'Breakfast', desc: 'Idli (3) + Sambar + Banana', kcal: 420, icon: '🌅' },
  { type: 'Lunch', desc: 'Rice + Dal + Sabzi + Curd', kcal: 650, icon: '☀️' },
  { type: 'Evening', desc: 'Peanuts + Tea', kcal: 180, icon: '🌤️' },
  { type: 'Dinner', desc: 'Roti (3) + Paneer curry', kcal: 520, icon: '🌙' },
]

export default function PlanScreen() {
  const [tab, setTab] = useState('workout')
  const [modalDay, setModalDay] = useState(null)

  return (
    <div>
      <div className="screen-header">
        <h1>{tab === 'workout' ? "This Week's Workouts" : "Today's Meals"}</h1>
        <p>{tab === 'workout' ? 'Tap today to see exercises' : 'Your KiNEO-planned nutrition'}</p>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'workout' ? 'active' : ''}`} onClick={() => setTab('workout')}>
          💪 Workout
        </button>
        <button className={`tab-btn ${tab === 'meals' ? 'active' : ''}`} onClick={() => setTab('meals')}>
          🥗 Meals
        </button>
      </div>

      {tab === 'workout' && (
        <div style={{ padding: '0 16px' }}>
          {workouts.map((w, i) => {
            const isToday = w.status === 'today'
            const isDone = w.status === 'done'
            const isRest = w.status === 'rest'
            return (
              <div
                key={i}
                onClick={() => isToday && setModalDay(w)}
                style={{
                  background: isToday ? 'linear-gradient(135deg, #7c3aed, #9d5ff5)' : '#fff',
                  border: `1px solid ${isToday ? 'transparent' : isDone ? 'rgba(22,163,74,0.3)' : '#e2d9f3'}`,
                  borderRadius: 14,
                  padding: 14,
                  marginBottom: 10,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  cursor: isToday ? 'pointer' : 'default',
                  opacity: isRest ? 0.5 : 1,
                  boxShadow: isToday ? '0 4px 16px rgba(124,58,237,0.3)' : '0 1px 6px rgba(124,58,237,0.06)',
                }}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: isToday ? 'rgba(255,255,255,0.2)' : isDone ? 'rgba(22,163,74,0.1)' : '#f4f0ff',
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: isToday ? '#fff' : '#6b5b8a' }}>{w.day}</div>
                  <div style={{ fontSize: 10, color: isToday ? 'rgba(255,255,255,0.7)' : '#9d8cba' }}>{w.date.split(' ')[1]}</div>
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: isToday ? '#fff' : '#1a0a3c' }}>{w.name}</div>
                  {w.duration && (
                    <div style={{ fontSize: 12, color: isToday ? 'rgba(255,255,255,0.75)' : '#6b5b8a', marginTop: 2 }}>⏱ {w.duration}</div>
                  )}
                </div>

                <div>
                  {isDone && <span style={{ fontSize: 18, color: '#16a34a' }}>✓</span>}
                  {isToday && <span style={{ fontSize: 12, color: '#fff', fontWeight: 700 }}>TODAY ›</span>}
                  {w.status === 'upcoming' && <span style={{ fontSize: 18, color: '#d4c8f0' }}>○</span>}
                  {isRest && <span style={{ fontSize: 14, color: '#9d8cba' }}>😴</span>}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {tab === 'meals' && (
        <div style={{ padding: '0 16px' }}>
          {meals.map((m, i) => (
            <div key={i} className="card" style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                background: 'rgba(124,58,237,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, flexShrink: 0,
              }}>{m.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: '#1a0a3c' }}>{m.type}</div>
                <div style={{ fontSize: 12, color: '#6b5b8a', marginTop: 2 }}>{m.desc}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#f97316' }}>{m.kcal}</div>
                <div style={{ fontSize: 10, color: '#6b5b8a' }}>kcal</div>
              </div>
            </div>
          ))}

          <div className="card" style={{ marginTop: 4 }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8, color: '#1a0a3c' }}>Daily Total</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 8 }}>
              {[
                { label: 'Calories', value: '1,770', color: '#f97316' },
                { label: 'Protein', value: '68g', color: '#7c3aed' },
                { label: 'Carbs', value: '210g', color: '#16a34a' },
                { label: 'Fat', value: '45g', color: '#d97706' },
              ].map(s => (
                <div key={s.label} style={{ textAlign: 'center', padding: '8px 4px', background: '#f4f0ff', borderRadius: 10 }}>
                  <div style={{ fontSize: 14, fontWeight: 800, color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: 10, color: '#6b5b8a' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {modalDay && (
        <div className="modal-overlay" onClick={() => setModalDay(null)}>
          <div className="modal-sheet" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 12, color: '#6b5b8a' }}>TODAY · WED</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#1a0a3c' }}>Core & Abs</div>
                <div style={{ fontSize: 12, color: '#6b5b8a', marginTop: 2 }}>⏱ 20 min · Moderate</div>
              </div>
              <button onClick={() => setModalDay(null)} style={{
                background: '#f4f0ff', border: 'none', color: '#6b5b8a',
                width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', fontSize: 16,
              }}>✕</button>
            </div>

            {wedExercises.map((ex, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
                <div style={{
                  width: 72, height: 52, borderRadius: 10, flexShrink: 0,
                  background: `${ex.color}18`,
                  border: `1px solid ${ex.color}33`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 9, color: ex.color, fontWeight: 700, textAlign: 'center', padding: 4,
                }}>
                  {ex.name}<br/>Demo
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: '#1a0a3c' }}>{ex.name}</div>
                  <div style={{ fontSize: 12, color: '#6b5b8a' }}>{ex.sets}</div>
                </div>
              </div>
            ))}

            <button className="btn-orange" style={{ marginTop: 8 }}>🏃 Start Session</button>
          </div>
        </div>
      )}
    </div>
  )
}
