import React, { useState } from 'react'

const initialQuests = [
  { id: 1, name: "Complete today's workout", xp: 50, status: 'pending', icon: '💪', category: 'Fitness' },
  { id: 2, name: 'Drink 8 glasses of water', xp: 20, status: 'inprogress', progress: { current: 6, total: 8 }, icon: '💧', category: 'Health' },
  { id: 3, name: "Log today's meals", xp: 30, status: 'done', icon: '🥗', category: 'Nutrition' },
  { id: 4, name: 'Take a 10-min walk in break', xp: 25, status: 'pending', icon: '🚶', category: 'Activity' },
  { id: 5, name: 'Do a 5-min morning stretch', xp: 15, status: 'done', icon: '🧘', category: 'Flexibility' },
  { id: 6, name: 'Sleep 7+ hours tonight', xp: 40, status: 'pending', icon: '😴', category: 'Recovery' },
]

const challenges = [
  { id: 1, name: '7-Day Streak Challenge', emoji: '🔥', color: '#f97316', xp: 200, days: 7, daysDone: 6, desc: 'Work out every day for 7 days', timeLeft: 'Complete today!' },
  { id: 2, name: 'Hostel Floor League', emoji: '🏠', color: '#7c3aed', xp: 150, desc: "Beat your floor's weekly step count", mySteps: 4120, floorAvg: 3800, timeLeft: '3 days left' },
  { id: 3, name: '30-Day Consistency', emoji: '📅', color: '#16a34a', xp: 500, days: 30, daysDone: 21, desc: 'Train 4+ days/week for 30 days', timeLeft: '9 days left' },
  { id: 4, name: 'Class Fitness Battle', emoji: '🏫', color: '#1d4ed8', xp: 300, desc: 'Your class vs another — most active wins', myScore: 2240, theirScore: 1980, timeLeft: '5 days left' },
]

const badges = [
  { emoji: '🔥', name: '7-Day Streak', earned: true, desc: 'Trained 7 days in a row' },
  { emoji: '💧', name: 'Hydration Hero', earned: true, desc: 'Hit water goal 5 days running' },
  { emoji: '💪', name: 'Push-up Pro', earned: true, desc: 'Did 18 push-ups in one go' },
  { emoji: '🌅', name: 'Early Bird', earned: false, desc: 'Work out before 8 AM, 3 times' },
  { emoji: '🏃', name: '10K Steps', earned: false, desc: 'Hit 10,000 steps in a day' },
  { emoji: '🥗', name: 'Meal Master', earned: false, desc: 'Log meals for 7 days straight' },
  { emoji: '🏆', name: 'League Champion', earned: false, desc: 'Win a hostel/class league' },
  { emoji: '📚', name: 'Exam Warrior', earned: false, desc: 'Keep streak during exam week' },
  { emoji: '🧬', name: 'Body Recomp', earned: false, desc: 'Lose 1cm waist and gain strength same week' },
]

const leaderboard = [
  { rank: 1, name: 'Arjun R.', xp: 520, level: 6, isYou: false },
  { rank: 2, name: 'Ubaid S.', xp: 340, level: 4, isYou: true },
  { rank: 3, name: 'Priya M.', xp: 280, level: 3, isYou: false },
  { rank: 4, name: 'Ravi K.', xp: 210, level: 3, isYou: false },
  { rank: 5, name: 'Sneha T.', xp: 180, level: 2, isYou: false },
  { rank: 6, name: 'Kiran B.', xp: 150, level: 2, isYou: false },
]

const rankIcon = r => r === 1 ? '👑' : r === 2 ? '⭐' : r === 3 ? '🥉' : null

export default function QuestsScreen() {
  const [quests, setQuests] = useState(initialQuests)
  const [tab, setTab] = useState('quests')
  const [claimedBonus, setClaimedBonus] = useState(false)

  const totalXP = quests.filter(q => q.status === 'done').reduce((s, q) => s + q.xp, 0) + 340
  const doneCount = quests.filter(q => q.status === 'done').length

  const startQuest = id => setQuests(qs => qs.map(q => q.id === id ? { ...q, status: 'inprogress', progress: { current: 0, total: 1 } } : q))
  const completeQuest = id => setQuests(qs => qs.map(q => q.id === id ? { ...q, status: 'done', progress: null } : q))

  return (
    <div className="slide-up">
      <div style={{ padding: '20px 16px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#1a0a3c' }}>Quests & Challenges</h1>
          <p style={{ fontSize: 13, color: '#6b5b8a', marginTop: 2 }}>Stay consistent, earn rewards</p>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #7c3aed, #9d5ff5)',
          borderRadius: 14, padding: '8px 14px', textAlign: 'center',
          boxShadow: '0 4px 14px rgba(124,58,237,0.3)',
        }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>LEVEL 4</div>
          <div style={{ fontSize: 16, fontWeight: 900, color: '#fff' }}>{totalXP} XP</div>
        </div>
      </div>

      <div style={{ padding: '0 16px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#6b5b8a', marginBottom: 6 }}>
          <span>Level 4</span><span>{totalXP} / 500 XP to Level 5</span>
        </div>
        <div className="progress-bar-track">
          <div className="progress-bar-fill" style={{ width: `${(totalXP / 500) * 100}%`, background: 'linear-gradient(90deg, #7c3aed, #9d5ff5)' }} />
        </div>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'quests' ? 'active' : ''}`} onClick={() => setTab('quests')}>Quests</button>
        <button className={`tab-btn ${tab === 'challenges' ? 'active' : ''}`} onClick={() => setTab('challenges')}>Challenges</button>
        <button className={`tab-btn ${tab === 'badges' ? 'active' : ''}`} onClick={() => setTab('badges')}>Badges</button>
        <button className={`tab-btn ${tab === 'league' ? 'active' : ''}`} onClick={() => setTab('league')}>League</button>
      </div>

      <div style={{ padding: '0 16px' }}>

        {tab === 'quests' && (
          <>
            {/* Daily progress ring */}
            <div style={{
              background: 'linear-gradient(135deg, #7c3aed, #9d5ff5)',
              borderRadius: 16, padding: 14, marginBottom: 14,
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>TODAY'S PROGRESS</div>
                <div style={{ fontSize: 22, fontWeight: 900, color: '#fff', marginTop: 2 }}>{doneCount} / {initialQuests.length} tasks</div>
              </div>
              <svg width="56" height="56" viewBox="0 0 56 56">
                <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="5" />
                <circle cx="28" cy="28" r="22" fill="none" stroke="#fff" strokeWidth="5"
                  strokeDasharray={`${(doneCount / initialQuests.length) * 138} 138`}
                  strokeLinecap="round" transform="rotate(-90 28 28)" />
                <text x="28" y="33" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
                  {Math.round((doneCount / initialQuests.length) * 100)}%
                </text>
              </svg>
            </div>

            {quests.map(q => (
              <div key={q.id} style={{
                background: q.status === 'done' ? 'rgba(22,163,74,0.05)' : '#fff',
                border: `1px solid ${q.status === 'done' ? 'rgba(22,163,74,0.25)' : '#e2d9f3'}`,
                borderRadius: 14, padding: 14, marginBottom: 8,
                boxShadow: '0 1px 6px rgba(124,58,237,0.05)',
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                    background: q.status === 'done' ? 'rgba(22,163,74,0.12)' : 'rgba(124,58,237,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                  }}>{q.status === 'done' ? '✅' : q.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: q.status === 'done' ? '#16a34a' : '#1a0a3c' }}>{q.name}</div>
                    <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
                      <span className="badge badge-purple" style={{ fontSize: 10 }}>+{q.xp} XP</span>
                      <span className="badge badge-gray" style={{ fontSize: 10 }}>{q.category}</span>
                    </div>
                  </div>
                  {q.status === 'pending' && (
                    <button onClick={() => startQuest(q.id)} style={{
                      background: '#7c3aed', border: 'none', color: '#fff',
                      borderRadius: 8, padding: '6px 12px', fontSize: 12, fontWeight: 700, cursor: 'pointer',
                    }}>Start</button>
                  )}
                  {q.status === 'inprogress' && (
                    <button onClick={() => completeQuest(q.id)} style={{
                      background: '#f97316', border: 'none', color: '#fff',
                      borderRadius: 8, padding: '6px 10px', fontSize: 12, fontWeight: 700, cursor: 'pointer',
                    }}>Done ✓</button>
                  )}
                  {q.status === 'done' && <span style={{ fontSize: 20, color: '#16a34a' }}>✓</span>}
                </div>
                {q.progress && q.status === 'inprogress' && (
                  <div style={{ marginTop: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#6b5b8a', marginBottom: 4 }}>
                      <span>Progress</span><span>{q.progress.current}/{q.progress.total}</span>
                    </div>
                    <div className="progress-bar-track">
                      <div className="progress-bar-fill" style={{ width: `${(q.progress.current / q.progress.total) * 100}%`, background: '#7c3aed' }} />
                    </div>
                  </div>
                )}
              </div>
            ))}

            {doneCount >= 4 && !claimedBonus && (
              <div style={{
                background: 'rgba(22,163,74,0.08)', border: '1px solid rgba(22,163,74,0.3)',
                borderRadius: 16, padding: 16, marginTop: 8,
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#15803d' }}>🎉 Bonus Unlocked!</div>
                  <div style={{ fontSize: 12, color: '#6b5b8a', marginTop: 2 }}>4+ tasks done — +50 XP bonus</div>
                </div>
                <button onClick={() => setClaimedBonus(true)} style={{
                  background: '#16a34a', border: 'none', color: '#fff',
                  borderRadius: 10, padding: '8px 14px', fontSize: 13, fontWeight: 700, cursor: 'pointer',
                }}>Claim</button>
              </div>
            )}
            {claimedBonus && <div style={{ textAlign: 'center', padding: '12px 0', fontSize: 13, color: '#16a34a', fontWeight: 600 }}>✅ +50 XP bonus claimed!</div>}
          </>
        )}

        {tab === 'challenges' && (
          <>
            {challenges.map(c => (
              <div key={c.id} className="card" style={{ borderColor: `${c.color}33` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <div style={{ width: 42, height: 42, borderRadius: 12, flexShrink: 0, background: `${c.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{c.emoji}</div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 800, color: '#1a0a3c' }}>{c.name}</div>
                      <div style={{ fontSize: 12, color: '#6b5b8a', marginTop: 2 }}>{c.desc}</div>
                    </div>
                  </div>
                  <span style={{ fontSize: 10, color: c.color, fontWeight: 700, background: `${c.color}15`, padding: '3px 8px', borderRadius: 6 }}>+{c.xp} XP</span>
                </div>

                {c.days && (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#6b5b8a', marginBottom: 5 }}>
                      <span>{c.timeLeft}</span><span>{c.daysDone}/{c.days} days</span>
                    </div>
                    <div className="progress-bar-track">
                      <div className="progress-bar-fill" style={{ width: `${(c.daysDone / c.days) * 100}%`, background: c.color }} />
                    </div>
                  </>
                )}
                {c.mySteps && (
                  <div style={{ display: 'flex', gap: 16, padding: '8px 12px', background: '#f4f0ff', borderRadius: 10, marginTop: 8 }}>
                    <div><div style={{ fontSize: 10, color: '#6b5b8a' }}>Your steps</div><div style={{ fontSize: 15, fontWeight: 700, color: '#16a34a' }}>{c.mySteps.toLocaleString()}</div></div>
                    <div><div style={{ fontSize: 10, color: '#6b5b8a' }}>Floor avg</div><div style={{ fontSize: 15, fontWeight: 700, color: '#1a0a3c' }}>{c.floorAvg.toLocaleString()}</div></div>
                    <div style={{ marginLeft: 'auto' }}><span className="badge badge-green">✓ Winning</span></div>
                  </div>
                )}
                {c.myScore && (
                  <div style={{ display: 'flex', gap: 16, padding: '8px 12px', background: '#f4f0ff', borderRadius: 10, marginTop: 8 }}>
                    <div><div style={{ fontSize: 10, color: '#6b5b8a' }}>Your class</div><div style={{ fontSize: 15, fontWeight: 700, color: '#1d4ed8' }}>{c.myScore}</div></div>
                    <div><div style={{ fontSize: 10, color: '#6b5b8a' }}>Opponents</div><div style={{ fontSize: 15, fontWeight: 700, color: '#1a0a3c' }}>{c.theirScore}</div></div>
                    <div style={{ marginLeft: 'auto', fontSize: 11, color: '#6b5b8a' }}>{c.timeLeft}</div>
                  </div>
                )}
              </div>
            ))}
          </>
        )}

        {tab === 'badges' && (
          <>
            <div style={{ fontSize: 12, color: '#6b5b8a', marginBottom: 14 }}>Earned <strong style={{ color: '#1a0a3c' }}>3</strong> of {badges.length} badges</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
              {badges.map((b, i) => (
                <div key={i} style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  padding: '14px 8px',
                  background: b.earned ? 'rgba(124,58,237,0.08)' : '#f4f0ff',
                  border: `1px solid ${b.earned ? 'rgba(124,58,237,0.3)' : '#e2d9f3'}`,
                  borderRadius: 14, gap: 6,
                }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: '50%',
                    background: b.earned ? 'linear-gradient(135deg, #7c3aed, #9d5ff5)' : '#e2d9f3',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 24, filter: b.earned ? 'none' : 'grayscale(1)',
                    opacity: b.earned ? 1 : 0.5,
                    boxShadow: b.earned ? '0 4px 12px rgba(124,58,237,0.3)' : 'none',
                  }}>{b.emoji}</div>
                  <div style={{ fontSize: 10, fontWeight: 700, textAlign: 'center', color: b.earned ? '#1a0a3c' : '#9d8cba' }}>{b.name}</div>
                  <div style={{ fontSize: 9, color: b.earned ? '#16a34a' : '#9d8cba', textAlign: 'center', lineHeight: 1.4 }}>
                    {b.earned ? '✓ Earned' : b.desc}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === 'league' && (
          <>
            <div style={{
              background: 'linear-gradient(135deg, #7c3aed, #9d5ff5)',
              borderRadius: 16, padding: 16, marginBottom: 14, textAlign: 'center',
            }}>
              <div style={{ fontSize: 24 }}>🏠</div>
              <div style={{ fontSize: 16, fontWeight: 800, marginTop: 4, color: '#fff' }}>Hostel League</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>Week of Dec 16–22</div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 12 }}>
                {[
                  { label: 'Your rank', val: '#2', color: '#fff' },
                  { label: 'XP this week', val: '340', color: '#fff' },
                  { label: 'Gap to #1', val: '180', color: 'rgba(255,255,255,0.7)' },
                ].map((m, i) => (
                  <React.Fragment key={m.label}>
                    {i > 0 && <div style={{ width: 1, background: 'rgba(255,255,255,0.2)' }} />}
                    <div><div style={{ fontSize: 10, color: 'rgba(255,255,255,0.65)' }}>{m.label}</div><div style={{ fontSize: 20, fontWeight: 900, color: m.color }}>{m.val}</div></div>
                  </React.Fragment>
                ))}
              </div>
            </div>

            {leaderboard.map((entry, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                borderRadius: 12, marginBottom: 6,
                background: entry.isYou ? 'rgba(124,58,237,0.08)' : '#fff',
                border: entry.isYou ? '1px solid rgba(124,58,237,0.3)' : '1px solid #e2d9f3',
                boxShadow: '0 1px 4px rgba(124,58,237,0.05)',
              }}>
                <div style={{ width: 30, textAlign: 'center' }}>
                  {rankIcon(entry.rank)
                    ? <span style={{ fontSize: 20 }}>{rankIcon(entry.rank)}</span>
                    : <span style={{ color: '#9d8cba', fontSize: 13, fontWeight: 600 }}>#{entry.rank}</span>}
                </div>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                  background: entry.isYou ? 'linear-gradient(135deg, #7c3aed, #9d5ff5)' : '#ede8ff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 700, color: entry.isYou ? '#fff' : '#6b5b8a',
                }}>{entry.name[0]}</div>
                <div style={{ flex: 1 }}>
                  <span style={{ fontWeight: entry.isYou ? 800 : 500, fontSize: 14, color: '#1a0a3c' }}>{entry.name}</span>
                  {entry.isYou && <span style={{ marginLeft: 6, fontSize: 10, color: '#7c3aed', fontWeight: 700 }}>YOU</span>}
                  <div style={{ fontSize: 10, color: '#9d8cba', marginTop: 1 }}>Level {entry.level}</div>
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: entry.rank === 1 ? '#d97706' : entry.isYou ? '#7c3aed' : '#6b5b8a' }}>
                  {entry.xp} XP
                </div>
              </div>
            ))}
          </>
        )}

      </div>
    </div>
  )
}
