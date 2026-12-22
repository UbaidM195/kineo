import React, { useState } from 'react'

const exercises = {
  upperBody: [
    { name: 'Push-ups',         sets: '3 × 15', rest: '45s', muscle: 'Chest, Triceps',  difficulty: 'Beginner', emoji: '🤸', tip: 'Keep core tight, lower slowly for 2 counts.' },
    { name: 'Pike Push-ups',    sets: '3 × 10', rest: '45s', muscle: 'Shoulders',       difficulty: 'Beginner', emoji: '🏋️', tip: 'Form a triangle with your body — hips high.' },
    { name: 'Diamond Push-ups', sets: '2 × 8',  rest: '60s', muscle: 'Triceps',         difficulty: 'Moderate', emoji: '💎', tip: 'Fingers form a diamond under your chest.' },
    { name: 'Incline Push-ups', sets: '3 × 12', rest: '30s', muscle: 'Upper Chest',     difficulty: 'Beginner', emoji: '📐', tip: 'Use a chair or desk. Great for beginners.' },
  ],
  core: [
    { name: 'Plank',             sets: '3 × 30s', rest: '30s', muscle: 'Core',       difficulty: 'Beginner', emoji: '🪵', tip: "Breathe steadily. Don't let hips sag." },
    { name: 'Crunches',          sets: '3 × 20',  rest: '30s', muscle: 'Abs',        difficulty: 'Beginner', emoji: '🏋️', tip: 'Squeeze abs, not pull your neck.' },
    { name: 'Leg Raises',        sets: '3 × 12',  rest: '30s', muscle: 'Lower Abs', difficulty: 'Moderate', emoji: '🦵', tip: 'Keep legs straight and lower slowly.' },
    { name: 'Mountain Climbers', sets: '3 × 20s', rest: '30s', muscle: 'Core, Cardio', difficulty: 'Moderate', emoji: '⛰️', tip: 'Keep back flat, pace yourself.' },
  ],
  lowerBody: [
    { name: 'Bodyweight Squats', sets: '3 × 20',    rest: '45s', muscle: 'Quads, Glutes',    difficulty: 'Beginner', emoji: '🦵', tip: 'Push knees out, sit back into it.' },
    { name: 'Glute Bridges',     sets: '3 × 15',    rest: '30s', muscle: 'Glutes, Hamstrings', difficulty: 'Beginner', emoji: '🌉', tip: 'Squeeze at top and hold 1 second.' },
    { name: 'Lunges',            sets: '3 × 10 ea', rest: '45s', muscle: 'Quads, Glutes',    difficulty: 'Moderate', emoji: '🚶', tip: 'Keep front knee above ankle.' },
    { name: 'Calf Raises',       sets: '3 × 25',    rest: '20s', muscle: 'Calves',           difficulty: 'Beginner', emoji: '👟', tip: 'Rise all the way up on toes.' },
  ],
  cardio: [
    { name: 'Jumping Jacks',       sets: '3 × 30s', rest: '20s', muscle: 'Full Body',  difficulty: 'Beginner', emoji: '⭐', tip: 'Land softly to protect knees.' },
    { name: 'High Knees',          sets: '3 × 20s', rest: '20s', muscle: 'Cardio, Core', difficulty: 'Moderate', emoji: '🏃', tip: 'Drive knees up to hip height.' },
    { name: 'Burpees',             sets: '3 × 8',   rest: '60s', muscle: 'Full Body',  difficulty: 'Hard',     emoji: '💥', tip: 'Step instead of jump as a beginner.' },
    { name: 'Skipping (no rope)',  sets: '3 × 30s', rest: '20s', muscle: 'Cardio',     difficulty: 'Beginner', emoji: '🪢', tip: 'Mimic the motion — great indoors.' },
  ],
}

const weekPlan = [
  { day: 'Mon', focus: 'Upper Body',  duration: '15 min', key: 'upperBody', color: '#7c3aed' },
  { day: 'Tue', focus: 'Active Rest', duration: '10 min walk', key: null, color: '#16a34a', isRest: true },
  { day: 'Wed', focus: 'Core & Abs',  duration: '20 min', key: 'core', color: '#f97316', isToday: true },
  { day: 'Thu', focus: 'Active Rest', duration: '10 min walk', key: null, color: '#16a34a', isRest: true },
  { day: 'Fri', focus: 'Lower Body',  duration: '20 min', key: 'lowerBody', color: '#1d4ed8' },
  { day: 'Sat', focus: 'Cardio',      duration: '15 min', key: 'cardio', color: '#d97706' },
  { day: 'Sun', focus: 'Full Rest',   duration: '—', key: null, color: '#9d8cba', isFull: true },
]

const diffColor = d => d === 'Beginner' ? '#16a34a' : d === 'Moderate' ? '#d97706' : '#dc2626'

export default function TrainerScreen({ onNavigate }) {
  const [tab, setTab] = useState('plan')
  const [examMode, setExamMode] = useState(false)
  const [selectedDay, setSelectedDay] = useState(null)
  const [selectedEx, setSelectedEx] = useState(null)
  const [exTab, setExTab] = useState('upperBody')
  const [mood, setMood] = useState('good')
  const [sleep, setSleep] = useState('7-8h')
  const [soreness, setSoreness] = useState(2)

  return (
    <div className="slide-up">
      <div style={{ padding: '20px 16px 12px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={() => onNavigate('home')} style={{ background: 'none', border: 'none', color: '#6b5b8a', fontSize: 22, cursor: 'pointer', padding: 0 }}>←</button>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 800, color: '#1a0a3c' }}>My Trainer</h1>
          <p style={{ fontSize: 12, color: '#6b5b8a' }}>Kin adapts every session to your day</p>
        </div>
      </div>

      {/* Kin avatar */}
      <div style={{ padding: '0 16px', marginBottom: 16 }}>
        <div style={{
          background: 'linear-gradient(135deg, #7c3aed, #9d5ff5)',
          borderRadius: 20, padding: 18,
          display: 'flex', alignItems: 'center', gap: 14,
          boxShadow: '0 4px 20px rgba(124,58,237,0.3)',
        }}>
          <div style={{
            width: 60, height: 60, borderRadius: '50%',
            background: 'rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28, flexShrink: 0,
          }}>🤖</div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 800, color: '#fff' }}>Kin</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 1 }}>Adaptive AI Trainer</div>
            <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
              <span style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 6 }}>🟢 Active</span>
              <span style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 6 }}>Level 4</span>
            </div>
          </div>
        </div>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'plan' ? 'active' : ''}`} onClick={() => setTab('plan')}>Weekly Plan</button>
        <button className={`tab-btn ${tab === 'library' ? 'active' : ''}`} onClick={() => setTab('library')}>Library</button>
        <button className={`tab-btn ${tab === 'checkin' ? 'active' : ''}`} onClick={() => setTab('checkin')}>Check-in</button>
      </div>

      <div style={{ padding: '0 16px' }}>

        {tab === 'plan' && (
          <>
            {/* Exam mode toggle */}
            <div style={{
              background: '#fff', border: '1px solid #e2d9f3', borderRadius: 14,
              padding: '12px 14px', marginBottom: 14,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              boxShadow: '0 1px 6px rgba(124,58,237,0.06)',
            }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#1a0a3c' }}>📚 Exam Week Mode</div>
                <div style={{ fontSize: 11, color: '#6b5b8a', marginTop: 2 }}>Shortens all sessions to 5 min</div>
              </div>
              <button onClick={() => setExamMode(v => !v)} style={{
                width: 46, height: 26, borderRadius: 13, border: 'none',
                background: examMode ? '#16a34a' : '#e2d9f3',
                cursor: 'pointer', position: 'relative', transition: 'background 0.2s', flexShrink: 0,
              }}>
                <div style={{
                  width: 20, height: 20, borderRadius: '50%', background: '#fff',
                  position: 'absolute', top: 3, left: examMode ? 23 : 3,
                  transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
                }} />
              </button>
            </div>

            {weekPlan.map((day, i) => (
              <button key={i} onClick={() => day.key && setSelectedDay(day)} style={{
                width: '100%',
                background: day.isToday ? 'linear-gradient(135deg, #7c3aed, #9d5ff5)' : '#fff',
                border: `1px solid ${day.isToday ? 'transparent' : '#e2d9f3'}`,
                borderRadius: 14, padding: 14, marginBottom: 8,
                display: 'flex', alignItems: 'center', gap: 12, cursor: day.key ? 'pointer' : 'default',
                textAlign: 'left', boxShadow: day.isToday ? '0 4px 16px rgba(124,58,237,0.3)' : '0 1px 4px rgba(124,58,237,0.05)',
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                  background: day.isToday ? 'rgba(255,255,255,0.2)' : '#f4f0ff',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: day.isToday ? '#fff' : '#6b5b8a' }}>{day.day}</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: day.isToday ? '#fff' : '#1a0a3c' }}>{day.focus}</div>
                  <div style={{ fontSize: 12, color: day.isToday ? 'rgba(255,255,255,0.75)' : '#6b5b8a', marginTop: 1 }}>
                    {day.isFull ? '😴 Rest day' : `⏱ ${examMode ? '5 min' : day.duration}`}
                  </div>
                </div>
                {day.isToday && <span style={{ fontSize: 11, color: '#fff', fontWeight: 700 }}>TODAY ›</span>}
                {day.key && !day.isToday && <span style={{ fontSize: 16, color: '#d4c8f0' }}>›</span>}
              </button>
            ))}
          </>
        )}

        {tab === 'library' && (
          <>
            <div className="tabs" style={{ margin: '0 0 16px' }}>
              {[
                { id: 'upperBody', label: '💪 Upper' },
                { id: 'core', label: '🎯 Core' },
                { id: 'lowerBody', label: '🦵 Lower' },
                { id: 'cardio', label: '🏃 Cardio' },
              ].map(t => (
                <button key={t.id} className={`tab-btn ${exTab === t.id ? 'active' : ''}`} onClick={() => setExTab(t.id)}>{t.label}</button>
              ))}
            </div>
            {exercises[exTab].map((ex, i) => (
              <button key={i} onClick={() => setSelectedEx(ex)} style={{
                width: '100%', background: '#fff', border: '1px solid #e2d9f3',
                borderRadius: 14, padding: 14, marginBottom: 8, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left',
                boxShadow: '0 1px 6px rgba(124,58,237,0.05)', transition: 'box-shadow 0.2s',
              }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0, background: 'rgba(124,58,237,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{ex.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#1a0a3c' }}>{ex.name}</div>
                  <div style={{ fontSize: 11, color: '#6b5b8a', marginTop: 2 }}>{ex.sets} · Rest {ex.rest}</div>
                  <div style={{ fontSize: 11, color: '#7c3aed', marginTop: 1 }}>{ex.muscle}</div>
                </div>
                <span style={{ fontSize: 10, fontWeight: 700, color: diffColor(ex.difficulty), background: `${diffColor(ex.difficulty)}15`, padding: '3px 8px', borderRadius: 6 }}>{ex.difficulty}</span>
              </button>
            ))}
          </>
        )}

        {tab === 'checkin' && (
          <>
            <div className="card">
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 14, color: '#1a0a3c' }}>📋 Daily Check-in</div>

              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 12, color: '#6b5b8a', marginBottom: 8, fontWeight: 600 }}>How are you feeling?</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[{ id: 'tired', emoji: '😴', label: 'Tired' }, { id: 'good', emoji: '😊', label: 'Good' }, { id: 'energized', emoji: '⚡', label: 'Energized' }].map(m => (
                    <button key={m.id} onClick={() => setMood(m.id)} style={{
                      flex: 1, background: mood === m.id ? 'rgba(124,58,237,0.1)' : '#f4f0ff',
                      border: `1.5px solid ${mood === m.id ? '#7c3aed' : '#e2d9f3'}`,
                      borderRadius: 12, padding: '10px 4px', cursor: 'pointer',
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, transition: 'all 0.2s',
                    }}>
                      <span style={{ fontSize: 22 }}>{m.emoji}</span>
                      <span style={{ fontSize: 11, color: mood === m.id ? '#7c3aed' : '#6b5b8a', fontWeight: 600 }}>{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 12, color: '#6b5b8a', marginBottom: 8, fontWeight: 600 }}>Sleep last night</div>
                <div style={{ display: 'flex', gap: 6 }}>
                  {['< 5h', '5-6h', '6-7h', '7-8h', '8h+'].map(s => (
                    <button key={s} onClick={() => setSleep(s)} style={{
                      flex: 1, background: sleep === s ? '#7c3aed' : '#f4f0ff',
                      border: `1px solid ${sleep === s ? '#7c3aed' : '#e2d9f3'}`,
                      borderRadius: 8, padding: '6px 2px',
                      color: sleep === s ? '#fff' : '#6b5b8a',
                      fontSize: 10, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s',
                    }}>{s}</button>
                  ))}
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#6b5b8a', marginBottom: 8 }}>
                  <span style={{ fontWeight: 600 }}>Muscle soreness</span>
                  <span>Level {soreness}/5</span>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  {[1,2,3,4,5].map(n => (
                    <button key={n} onClick={() => setSoreness(n)} style={{
                      flex: 1, height: 36, borderRadius: 10,
                      background: n <= soreness ? '#7c3aed' : '#f4f0ff',
                      border: `1px solid ${n <= soreness ? '#7c3aed' : '#e2d9f3'}`,
                      cursor: 'pointer', color: n <= soreness ? '#fff' : '#6b5b8a',
                      fontSize: 12, fontWeight: 700, transition: 'all 0.15s',
                    }}>{n}</button>
                  ))}
                </div>
              </div>
            </div>

            {/* Kin's response */}
            <div style={{
              background: 'linear-gradient(135deg, #7c3aed, #9d5ff5)',
              borderRadius: 16, padding: 18,
              boxShadow: '0 4px 20px rgba(124,58,237,0.3)',
            }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>🤖</div>
                <div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>KIN'S RECOMMENDATION</div>
                  <p style={{ fontSize: 13, color: '#fff', lineHeight: 1.6, marginTop: 4 }}>
                    {mood === 'tired' && soreness >= 4
                      ? '"You\'re tired and sore — 5-min light stretch only today. Rest is training too!"'
                      : mood === 'tired'
                      ? '"Feeling tired? Let\'s do a light 10-min routine — 3 easy exercises. Streak stays safe."'
                      : mood === 'energized'
                      ? '"You\'re energized — adding one bonus set today. Let\'s go! 🔥"'
                      : '"Good shape today — stick to the planned session. Focus on form."'}
                  </p>
                </div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 10, padding: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>Adjusted plan</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>
                    {mood === 'tired' && soreness >= 4 ? '5-min Stretch' : mood === 'tired' ? '10-min Light' : mood === 'energized' ? '25-min Intense' : '20-min Standard'}
                  </div>
                </div>
                <button className="btn-orange" style={{ width: 'auto', padding: '8px 16px', fontSize: 13 }}>Start</button>
              </div>
            </div>
          </>
        )}

      </div>

      {/* Day detail modal */}
      {selectedDay && (
        <div className="modal-overlay" onClick={() => setSelectedDay(null)}>
          <div className="modal-sheet" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 11, color: '#6b5b8a' }}>{selectedDay.day}</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#1a0a3c' }}>{selectedDay.focus}</div>
                <div style={{ fontSize: 12, color: '#6b5b8a', marginTop: 2 }}>⏱ {examMode ? '5 min' : selectedDay.duration}</div>
              </div>
              <button onClick={() => setSelectedDay(null)} style={{ background: '#f4f0ff', border: 'none', color: '#6b5b8a', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', fontSize: 16 }}>✕</button>
            </div>
            {selectedDay.key && exercises[selectedDay.key].slice(0, 3).map((ex, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '10px 0', borderBottom: i < 2 ? '1px solid #f0ebff' : 'none' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0, background: 'rgba(124,58,237,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{ex.emoji}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: '#1a0a3c' }}>{ex.name}</div>
                  <div style={{ fontSize: 12, color: '#6b5b8a' }}>{ex.sets} · Rest {ex.rest}</div>
                </div>
              </div>
            ))}
            <button className="btn-orange" style={{ marginTop: 16 }}>▶ Start Session</button>
          </div>
        </div>
      )}

      {/* Exercise detail modal */}
      {selectedEx && (
        <div className="modal-overlay" onClick={() => setSelectedEx(null)}>
          <div className="modal-sheet" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 11, color: '#6b5b8a' }}>EXERCISE GUIDE</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: '#1a0a3c', marginTop: 2 }}>{selectedEx.emoji} {selectedEx.name}</div>
              </div>
              <button onClick={() => setSelectedEx(null)} style={{ background: '#f4f0ff', border: 'none', color: '#6b5b8a', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', fontSize: 16 }}>✕</button>
            </div>
            <div style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.2)', borderRadius: 16, height: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, flexDirection: 'column', gap: 8 }}>
              <span style={{ fontSize: 48 }}>{selectedEx.emoji}</span>
              <span style={{ fontSize: 11, color: '#6b5b8a' }}>Exercise Demo</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 16 }}>
              {[
                { label: 'Sets & Reps', value: selectedEx.sets },
                { label: 'Rest', value: selectedEx.rest },
                { label: 'Level', value: selectedEx.difficulty },
              ].map(s => (
                <div key={s.label} style={{ textAlign: 'center', padding: 10, background: '#f4f0ff', borderRadius: 10 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#1a0a3c' }}>{s.value}</div>
                  <div style={{ fontSize: 10, color: '#6b5b8a', marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: '#6b5b8a', marginBottom: 4 }}>MUSCLES WORKED</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#7c3aed' }}>{selectedEx.muscle}</div>
            </div>
            <div style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: 12, padding: 12, marginBottom: 16 }}>
              <div style={{ fontSize: 11, color: '#c2410c', fontWeight: 700, marginBottom: 4 }}>💡 KIN'S TIP</div>
              <div style={{ fontSize: 13, color: '#3a2060', lineHeight: 1.6 }}>"{selectedEx.tip}"</div>
            </div>
            <button className="btn-orange">▶ Add to Today's Session</button>
          </div>
        </div>
      )}
    </div>
  )
}
