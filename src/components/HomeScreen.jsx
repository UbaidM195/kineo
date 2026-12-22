import React, { useState } from 'react'

export default function HomeScreen({ onNavigate }) {
  const [showProfile, setShowProfile] = useState(false)

  if (showProfile) {
    return <ProfileScreen onBack={() => setShowProfile(false)} onNavigate={onNavigate} />
  }

  return (
    <div className="slide-up">
      {/* Top bar */}
      <div style={{ padding: '22px 16px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 12, color: '#9d5ff5', fontWeight: 600, letterSpacing: 0.5 }}>MONDAY, DEC 21</div>
          <h1 style={{ fontSize: 22, fontWeight: 800, marginTop: 2, color: '#1a0a3c' }}>Good morning, Ubaid 👋</h1>
          <p style={{ color: '#6b5b8a', fontSize: 13, marginTop: 2 }}>Let's stay active today!</p>
        </div>
        <button
          onClick={() => setShowProfile(true)}
          style={{
            width: 44, height: 44, borderRadius: '50%',
            background: 'linear-gradient(135deg, #7c3aed, #9d5ff5)',
            border: '2px solid rgba(157,95,245,0.4)',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, color: '#fff', fontWeight: 800,
            boxShadow: '0 0 16px rgba(124,58,237,0.4)',
          }}
        >U</button>
      </div>

      {/* Stats row */}
      <div style={{ padding: '0 16px 14px', display: 'flex', gap: 8 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          background: 'rgba(249,115,22,0.12)',
          border: '1px solid rgba(249,115,22,0.3)',
          borderRadius: 99, padding: '5px 12px',
        }}>
          <span style={{ fontSize: 14 }}>🔥</span>
          <span style={{ color: '#f97316', fontWeight: 700, fontSize: 13 }}>7-day streak</span>
        </div>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          background: 'rgba(124,58,237,0.12)',
          border: '1px solid rgba(124,58,237,0.3)',
          borderRadius: 99, padding: '5px 12px',
        }}>
          <span style={{ fontSize: 14 }}>⭐</span>
          <span style={{ color: '#9d5ff5', fontWeight: 700, fontSize: 13 }}>Level 4 · 340 XP</span>
        </div>
      </div>

      <div style={{ padding: '0 16px' }}>
        {/* Today's Plan — hero card */}
        <div style={{
          background: 'linear-gradient(135deg, #7c3aed 0%, #9d5ff5 100%)',
          border: 'none',
          borderRadius: 20,
          padding: 20,
          marginBottom: 12,
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* glow */}
          <div style={{
            position: 'absolute', top: -20, right: -20,
            width: 100, height: 100, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(124,58,237,0.3), transparent)',
          }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
            <div>
              <div style={{ fontSize: 11, color: '#a78bca', fontWeight: 600, letterSpacing: 0.5 }}>TODAY'S PLAN</div>
              <div style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>Core & Abs Circuit</div>
            </div>
            <span className="badge badge-orange">Moderate</span>
          </div>
          <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13, marginBottom: 6 }}>
            Free slot: <span style={{ color: '#fff', fontWeight: 600 }}>11:00 – 11:20 AM</span>
          </div>
          <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>⏱ <span style={{ color: '#fff' }}>20 min</span></div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>🔥 <span style={{ color: '#fff' }}>180 kcal</span></div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>💪 <span style={{ color: '#fff' }}>4 exercises</span></div>
          </div>
          <button
            onClick={() => onNavigate('plan')}
            className="btn-orange"
            style={{ padding: '11px 16px', fontSize: 14 }}
          >
            ▶ Start Workout
          </button>
        </div>

        {/* AI Suggestion from Kin */}
        <div className="card" style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%',
              background: 'linear-gradient(135deg, #7c3aed, #9d5ff5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, flexShrink: 0,
            }}>🤖</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 10, color: '#9d5ff5', marginBottom: 4, fontWeight: 700, letterSpacing: 0.5 }}>KIN SAYS</div>
              <p style={{ fontSize: 13, lineHeight: 1.6, color: '#3a2060' }}>
                "You have a 45-min break at 2 PM. Try a quick core circuit — it'll boost your afternoon focus! You slept 6.5 hrs, so I've adjusted today's intensity."
              </p>
              <button
                onClick={() => onNavigate('askkin')}
                style={{
                  background: 'none', border: 'none', color: '#7c3aed',
                  fontSize: 12, fontWeight: 700, cursor: 'pointer', marginTop: 6, padding: 0,
                }}
              >Ask Kin anything →</button>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 12 }}>
          {[
            { label: 'Calories', value: '1,842', unit: 'kcal', icon: '🔥', color: '#f97316' },
            { label: 'Steps', value: '4,120', unit: 'today', icon: '👟', color: '#7c3aed' },
            { label: 'Active', value: '15', unit: 'min', icon: '⚡', color: '#22c55e' },
          ].map(stat => (
            <div key={stat.label} className="card" style={{ padding: 12, textAlign: 'center', marginBottom: 0 }}>
              <div style={{ fontSize: 20, marginBottom: 4 }}>{stat.icon}</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: stat.color }}>{stat.value}</div>
              <div style={{ fontSize: 10, color: '#a78bca', marginTop: 1 }}>{stat.unit}</div>
            </div>
          ))}
        </div>

        {/* Quick Actions grid */}
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 12, color: '#a78bca', fontWeight: 600, letterSpacing: 0.5, marginBottom: 10 }}>QUICK ACTIONS</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[
              { icon: '🧬', label: 'BMI & Body', sub: 'Fat vs Muscle', tab: 'bmi', color: '#22c55e' },
              { icon: '💪', label: 'My Trainer', sub: 'Kin adaptive', tab: 'trainer', color: '#7c3aed' },
              { icon: '🥗', label: 'Diet Plans', sub: 'Mess-friendly', tab: 'nutrition', color: '#f59e0b' },
              { icon: '🏆', label: 'Challenges', sub: '3 active', tab: 'quests', color: '#f97316' },
            ].map(a => (
              <button
                key={a.label}
                onClick={() => onNavigate(a.tab)}
                style={{
                  background: '#fff',
                  border: '1px solid #e2d9f3',
                  borderRadius: 14, padding: '14px 12px',
                  cursor: 'pointer', textAlign: 'left',
                  transition: 'border-color 0.2s',
                }}
              >
                <div style={{ fontSize: 24, marginBottom: 6 }}>{a.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#1a0a3c' }}>{a.label}</div>
                <div style={{ fontSize: 11, color: a.color, marginTop: 2 }}>{a.sub}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Inactivity Alert */}
        <div style={{
          background: 'rgba(249,115,22,0.07)',
          border: '1px solid rgba(249,115,22,0.35)',
          borderRadius: 14,
          padding: 14,
          marginBottom: 12,
          display: 'flex',
          gap: 10,
          alignItems: 'flex-start',
        }}>
          <span style={{ fontSize: 20 }}>⚠️</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 14, color: '#f97316' }}>
              Sitting for 90 minutes
            </div>
            <div style={{ color: '#a78bca', fontSize: 12, marginTop: 2 }}>
              Take a 2-min stretch — shoulders, neck, wrists
            </div>
          </div>
          <button style={{
            background: 'rgba(249,115,22,0.2)', border: 'none',
            color: '#f97316', fontSize: 11, fontWeight: 700,
            cursor: 'pointer', padding: '4px 8px', borderRadius: 8,
          }}>Done</button>
        </div>

        {/* Free slots today */}
        <div className="card">
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: '#1a0a3c' }}>⚡ Free Slots Today</div>
          {[
            { time: '11:00–11:45 AM', duration: '45 min', suggestion: 'Core & Abs' },
            { time: '1:00–2:00 PM', duration: '1 hr', suggestion: 'Walk + Stretch' },
            { time: '4:30–5:30 PM', duration: '1 hr', suggestion: 'Lower Body' },
          ].map((slot, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              paddingBottom: i < 2 ? 10 : 0,
              marginBottom: i < 2 ? 10 : 0,
              borderBottom: i < 2 ? '1px solid #f0ebff' : 'none',
            }}>
              <div style={{
                width: 8, height: 8, borderRadius: '50%',
                background: '#f97316', flexShrink: 0,
              }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#1a0a3c' }}>{slot.time}</div>
                <div style={{ fontSize: 11, color: '#6b5b8a' }}>{slot.suggestion}</div>
              </div>
              <span className="badge badge-orange">{slot.duration}</span>
            </div>
          ))}
        </div>

        {/* Nearby link */}
        <button
          onClick={() => onNavigate('nearby')}
          style={{
            width: '100%', background: 'none', border: 'none',
            color: '#7c3aed', fontSize: 14, fontWeight: 600,
            cursor: 'pointer', textAlign: 'center', padding: '12px 0',
          }}
        >📍 Find nearby gyms & parks →</button>
      </div>
    </div>
  )
}

function ProfileScreen({ onBack, onNavigate }) {
  return (
    <div className="slide-up">
      <div style={{ padding: '20px 16px 12px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={onBack} style={{
          background: 'none', border: 'none', color: '#6b5b8a',
          fontSize: 22, cursor: 'pointer', padding: 0,
        }}>←</button>
        <h1 style={{ fontSize: 20, fontWeight: 800, color: '#1a0a3c' }}>My Profile</h1>
      </div>

      <div style={{ padding: '0 16px' }}>
        {/* Profile card */}
        <div className="card" style={{ textAlign: 'center', padding: 24 }}>
          <div style={{
            width: 72, height: 72, borderRadius: '50%',
            background: 'linear-gradient(135deg, #7c3aed, #9d5ff5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28, fontWeight: 800, color: '#fff',
            margin: '0 auto 12px',
            boxShadow: '0 0 20px rgba(124,58,237,0.3)',
          }}>U</div>
          <div style={{ fontSize: 20, fontWeight: 700, color: '#1a0a3c' }}>Ubaid Siraj</div>
          <div style={{ color: '#6b5b8a', fontSize: 13, marginTop: 2 }}>Beginner · Age 19</div>
          <div style={{ color: '#9d8cba', fontSize: 12, marginTop: 2 }}>BMSIT&M, Yelahanka</div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 12 }}>
            <span className="badge badge-purple">🏆 Level 4</span>
            <span className="badge badge-orange">🔥 7 Streak</span>
            <span className="badge badge-green">⭐ 340 XP</span>
          </div>
        </div>

        {/* Stats grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
          {[
            { label: 'Height', value: '175 cm', icon: '📏' },
            { label: 'Weight', value: '68 kg', icon: '⚖️' },
            { label: 'Goal', value: 'Lose fat & build muscle', icon: '🎯' },
            { label: 'Activity', value: 'Beginner', icon: '🏃' },
          ].map(s => (
            <div key={s.label} className="card" style={{ padding: 14, marginBottom: 0 }}>
              <div style={{ fontSize: 18, marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontSize: 11, color: '#6b5b8a', marginBottom: 2 }}>{s.label}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#1a0a3c' }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* BMI preview */}
        <button
          onClick={() => { onBack(); onNavigate('bmi') }}
          style={{
            width: '100%', background: 'none', border: 'none',
            padding: 0, cursor: 'pointer', textAlign: 'left', marginBottom: 12,
          }}
        >
          <div style={{
            background: 'linear-gradient(135deg, rgba(22,163,74,0.1), rgba(22,163,74,0.04))',
            border: '1px solid rgba(22,163,74,0.3)',
            borderRadius: 16, padding: 16,
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <div>
              <div style={{ fontSize: 12, color: '#6b5b8a' }}>BMI · Body Composition</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: '#16a34a' }}>22.2</div>
              <div style={{ fontSize: 12, color: '#15803d', marginTop: 2 }}>Normal · Fat loss in progress ✅</div>
            </div>
            <span className="badge badge-green">View Full →</span>
          </div>
        </button>
      </div>
    </div>
  )
}
