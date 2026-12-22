import React, { useState, useRef, useEffect } from 'react'

const initMessages = [
  { id: 1, from: 'kin', text: 'Good morning Ubaid! You have a free slot at 11 AM. Ready for your core workout? 💪' },
  { id: 2, from: 'user', text: "I'm feeling a bit tired today" },
  { id: 3, from: 'kin', text: "No worries! Let's switch to a light stretching routine instead — 10 mins, no strain. Your streak stays safe 🔥" },
  { id: 4, from: 'user', text: 'What should I eat before the workout?' },
  { id: 5, from: 'kin', text: 'Have a banana or 2 biscuits 30 mins before. Light carbs for quick energy — perfect for a short session! 🍌' },
]

const cannedResponses = [
  "Great question! For your fitness level, I'd recommend starting with 3 sets and resting 60 seconds between each. You're doing amazing! 💪",
  "Based on your timetable, your next free slot is at 2 PM. I'll remind you 15 minutes before — want me to plan a 10-min circuit? ⚡",
  "Your consistency this week is 85% — that's fantastic for a beginner! Keep it up and you'll unlock the 'Consistency King' badge in 2 days 🏆",
  "For muscle recovery, aim for 7-8 hours of sleep and have a protein-rich dinner like dal or eggs. Your body repairs overnight! 🌙",
  "You've burned approximately 320 kcal today. A light snack like a banana or curd would be perfect right now 🎯",
]

export default function AskKinScreen() {
  const [messages, setMessages] = useState(initMessages)
  const [input, setInput] = useState('')
  const [examMode, setExamMode] = useState(false)
  const [mood, setMood] = useState(null)
  const [soreness, setSoreness] = useState(3)
  const responseIdx = useRef(0)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = () => {
    const text = input.trim()
    if (!text) return
    const userMsg = { id: Date.now(), from: 'user', text }
    const kinReply = { id: Date.now() + 1, from: 'kin', text: cannedResponses[responseIdx.current % cannedResponses.length] }
    responseIdx.current++
    setMessages(msgs => [...msgs, userMsg])
    setTimeout(() => setMessages(msgs => [...msgs, kinReply]), 800)
    setInput('')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="screen-header">
        <h1>Ask Kin 🤖</h1>
        <p>Your adaptive AI trainer</p>
      </div>

      <div style={{ padding: '0 16px', overflowY: 'auto', flex: 1 }}>
        {/* Kin profile */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
          <div style={{
            width: 56, height: 56, borderRadius: '50%', flexShrink: 0,
            background: 'linear-gradient(135deg, #7c3aed, #9d5ff5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28, boxShadow: '0 4px 14px rgba(124,58,237,0.3)',
          }}>🤖</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: 18, color: '#1a0a3c' }}>Kin</div>
            <div style={{ fontSize: 12, color: '#6b5b8a' }}>Adaptive AI Fitness Trainer</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#16a34a' }} />
              <span style={{ fontSize: 11, color: '#16a34a' }}>Online — ready to help</span>
            </div>
          </div>
        </div>

        {/* Daily check-in */}
        <div className="card" style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12, color: '#1a0a3c' }}>Daily Check-in 📋</div>

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 12, color: '#6b5b8a', marginBottom: 8, fontWeight: 600 }}>How are you feeling today?</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {[{ emoji: '😴', label: 'Tired' }, { emoji: '😊', label: 'Good' }, { emoji: '⚡', label: 'Energized' }].map(m => (
                <button key={m.label} onClick={() => setMood(m.label)} style={{
                  flex: 1, background: mood === m.label ? 'rgba(124,58,237,0.1)' : '#f4f0ff',
                  border: `1.5px solid ${mood === m.label ? '#7c3aed' : '#e2d9f3'}`,
                  borderRadius: 10, padding: '8px 4px',
                  cursor: 'pointer', display: 'flex', flexDirection: 'column',
                  alignItems: 'center', gap: 4, transition: 'all 0.2s',
                }}>
                  <span style={{ fontSize: 20 }}>{m.emoji}</span>
                  <span style={{ fontSize: 11, color: mood === m.label ? '#7c3aed' : '#6b5b8a', fontWeight: 600 }}>{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 12, color: '#6b5b8a', marginBottom: 8, fontWeight: 600 }}>Soreness level:</div>
            <div style={{ display: 'flex', gap: 6 }}>
              {[1,2,3,4,5].map(n => (
                <button key={n} onClick={() => setSoreness(n)} style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: n <= soreness ? '#7c3aed' : '#f4f0ff',
                  border: `1px solid ${n <= soreness ? '#7c3aed' : '#e2d9f3'}`,
                  cursor: 'pointer', fontSize: 11, fontWeight: 700,
                  color: n <= soreness ? '#fff' : '#6b5b8a', transition: 'all 0.15s',
                }}>{n}</button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: '#f4f0ff', borderRadius: 10 }}>
            <span style={{ fontSize: 13, color: '#6b5b8a' }}>😴 Sleep last night</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#1a0a3c' }}>6.5 hrs</span>
          </div>
        </div>

        {/* Chat bubbles */}
        <div style={{ marginBottom: 12 }}>
          {messages.map(msg => (
            <div key={msg.id} style={{
              display: 'flex',
              justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start',
              marginBottom: 10, gap: 8, alignItems: 'flex-end',
            }}>
              {msg.from === 'kin' && (
                <div style={{
                  width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                  background: 'linear-gradient(135deg, #7c3aed, #9d5ff5)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
                }}>🤖</div>
              )}
              <div style={{
                maxWidth: '75%',
                background: msg.from === 'user' ? '#7c3aed' : '#fff',
                border: `1px solid ${msg.from === 'user' ? '#7c3aed' : '#e2d9f3'}`,
                borderRadius: msg.from === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                padding: '10px 14px', fontSize: 13, lineHeight: 1.6,
                color: msg.from === 'user' ? '#fff' : '#1a0a3c',
                boxShadow: '0 1px 6px rgba(124,58,237,0.08)',
              }}>{msg.text}</div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Exam mode */}
        <div className="card" style={{ marginBottom: 80 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, color: '#1a0a3c' }}>📚 Exam Week Mode</div>
              <div style={{ fontSize: 12, color: '#6b5b8a', lineHeight: 1.5 }}>
                Reduces all sessions to 5 minutes. Keeps your streak alive during exams.
              </div>
            </div>
            <button onClick={() => setExamMode(v => !v)} style={{
              width: 46, height: 26, borderRadius: 13, border: 'none',
              background: examMode ? '#16a34a' : '#e2d9f3',
              cursor: 'pointer', position: 'relative', transition: 'background 0.2s', flexShrink: 0, marginLeft: 12,
            }}>
              <div style={{
                width: 20, height: 20, borderRadius: '50%', background: '#fff',
                position: 'absolute', top: 3, left: examMode ? 23 : 3,
                transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
              }} />
            </button>
          </div>
          {examMode && (
            <div style={{ marginTop: 10, padding: 8, background: 'rgba(22,163,74,0.08)', borderRadius: 8, fontSize: 12, color: '#15803d' }}>
              ✓ Exam mode ON — sessions shortened to 5 min
            </div>
          )}
        </div>
      </div>

      {/* Chat input */}
      <div style={{
        position: 'sticky', bottom: 0,
        background: '#f4f0ff', borderTop: '1px solid #e2d9f3',
        padding: '10px 16px 12px', display: 'flex', gap: 10, alignItems: 'center',
      }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
          placeholder="Ask Kin anything..."
          style={{
            flex: 1, background: '#fff', border: '1px solid #e2d9f3',
            borderRadius: 12, padding: '12px 14px', color: '#1a0a3c',
            fontSize: 14, outline: 'none', boxShadow: '0 1px 4px rgba(124,58,237,0.06)',
          }}
        />
        <button onClick={sendMessage} style={{
          width: 44, height: 44, borderRadius: 12, border: 'none',
          background: input.trim() ? '#f97316' : '#e2d9f3',
          cursor: 'pointer', fontSize: 18,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'background 0.2s', flexShrink: 0,
        }}>➤</button>
      </div>
    </div>
  )
}
