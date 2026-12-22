import React, { useState } from 'react'

const plans = {
  veg:    { label: 'Vegetarian 🌱', color: '#16a34a', meals: [
    { type: 'Breakfast',   icon: '🌅', desc: 'Idli (3) + Sambar + Banana',           kcal: 420, protein: '14g', carbs: '72g',  fat: '6g'  },
    { type: 'Mid-Morning', icon: '🌤️', desc: 'Mixed nuts (small handful)',             kcal: 150, protein: '5g',  carbs: '6g',   fat: '12g' },
    { type: 'Lunch',       icon: '☀️', desc: 'Rice + Dal + Sabzi + Curd',             kcal: 650, protein: '22g', carbs: '102g', fat: '12g' },
    { type: 'Evening',     icon: '🌤️', desc: 'Peanuts (30g) + Tea (no sugar)',         kcal: 180, protein: '7g',  carbs: '8g',   fat: '12g' },
    { type: 'Dinner',      icon: '🌙', desc: 'Roti (3) + Paneer curry + Salad',       kcal: 520, protein: '24g', carbs: '62g',  fat: '16g' },
  ]},
  nonVeg: { label: 'Non-Veg 🍗', color: '#f97316', meals: [
    { type: 'Breakfast',   icon: '🌅', desc: 'Egg omelette (2) + Toast + Banana',    kcal: 460, protein: '22g', carbs: '56g',  fat: '14g' },
    { type: 'Mid-Morning', icon: '🌤️', desc: 'Boiled egg (1) + Apple',               kcal: 130, protein: '8g',  carbs: '18g',  fat: '4g'  },
    { type: 'Lunch',       icon: '☀️', desc: 'Rice + Dal + Chicken curry + Salad',  kcal: 720, protein: '38g', carbs: '88g',  fat: '16g' },
    { type: 'Evening',     icon: '🌤️', desc: 'Boiled eggs (2) + Tea',               kcal: 200, protein: '12g', carbs: '4g',   fat: '12g' },
    { type: 'Dinner',      icon: '🌙', desc: 'Roti (3) + Egg bhurji + Salad',       kcal: 490, protein: '28g', carbs: '58g',  fat: '14g' },
  ]},
  bulk:   { label: 'Muscle Gain 💪', color: '#7c3aed', meals: [
    { type: 'Breakfast',   icon: '🌅', desc: 'Egg omelette (3) + Oats + Banana',    kcal: 580, protein: '32g', carbs: '76g',  fat: '14g' },
    { type: 'Mid-Morning', icon: '🌤️', desc: 'Peanut butter toast + Milk',          kcal: 320, protein: '18g', carbs: '34g',  fat: '14g' },
    { type: 'Lunch',       icon: '☀️', desc: 'Rice (2 cups) + Dal + Chicken + Curd',kcal: 850, protein: '46g', carbs: '118g', fat: '18g' },
    { type: 'Pre-Workout', icon: '⚡', desc: 'Banana + 2 dates',                    kcal: 160, protein: '2g',  carbs: '40g',  fat: '0g'  },
    { type: 'Dinner',      icon: '🌙', desc: 'Roti (4) + Paneer + Dal + Salad',    kcal: 720, protein: '34g', carbs: '94g',  fat: '18g' },
  ]},
  cut:    { label: 'Fat Loss 🔥', color: '#dc2626', meals: [
    { type: 'Breakfast',   icon: '🌅', desc: 'Egg whites (3) + Poha + Tea',         kcal: 320, protein: '20g', carbs: '44g',  fat: '4g'  },
    { type: 'Mid-Morning', icon: '🌤️', desc: 'Cucumber + Lemon water',              kcal: 30,  protein: '1g',  carbs: '6g',   fat: '0g'  },
    { type: 'Lunch',       icon: '☀️', desc: 'Rice (small) + Dal + Sabzi + Salad', kcal: 480, protein: '18g', carbs: '78g',  fat: '8g'  },
    { type: 'Evening',     icon: '🌤️', desc: 'Green tea + Almonds (10)',            kcal: 90,  protein: '3g',  carbs: '4g',   fat: '7g'  },
    { type: 'Dinner',      icon: '🌙', desc: 'Roti (2) + Chicken breast + Salad',  kcal: 420, protein: '36g', carbs: '44g',  fat: '10g' },
  ]},
}

export default function NutritionScreen() {
  const [planKey, setPlanKey] = useState('veg')
  const [water, setWater] = useState(6)
  const [expandedMeal, setExpandedMeal] = useState(null)
  const [tab, setTab] = useState('today')

  const plan = plans[planKey]
  const totalKcal    = plan.meals.reduce((s, m) => s + m.kcal, 0)
  const totalProtein = plan.meals.reduce((s, m) => s + parseInt(m.protein), 0)
  const totalCarbs   = plan.meals.reduce((s, m) => s + parseInt(m.carbs), 0)
  const totalFat     = plan.meals.reduce((s, m) => s + parseInt(m.fat), 0)

  return (
    <div className="slide-up">
      <div className="screen-header">
        <h1>Fuel Plans 🥦</h1>
        <p>Mess-friendly, budget-smart nutrition</p>
      </div>

      {/* Plan selector */}
      <div style={{ padding: '0 16px 14px', display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none' }}>
        {Object.entries(plans).map(([key, p]) => (
          <button key={key} onClick={() => setPlanKey(key)} style={{
            flexShrink: 0, padding: '7px 14px', borderRadius: 99,
            background: planKey === key ? p.color : '#fff',
            border: `1.5px solid ${planKey === key ? p.color : '#e2d9f3'}`,
            color: planKey === key ? '#fff' : '#6b5b8a',
            fontSize: 12, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s',
            boxShadow: planKey === key ? `0 2px 10px ${p.color}44` : 'none',
          }}>{p.label}</button>
        ))}
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'today' ? 'active' : ''}`} onClick={() => setTab('today')}>Today's Plan</button>
        <button className={`tab-btn ${tab === 'tips' ? 'active' : ''}`} onClick={() => setTab('tips')}>Tips & Swaps</button>
        <button className={`tab-btn ${tab === 'water' ? 'active' : ''}`} onClick={() => setTab('water')}>Hydration</button>
      </div>

      <div style={{ padding: '0 16px' }}>

        {tab === 'today' && (
          <>
            {/* Calorie summary hero */}
            <div style={{
              background: `linear-gradient(135deg, ${plan.color}, ${plan.color}bb)`,
              borderRadius: 18, padding: 18, marginBottom: 14,
              boxShadow: `0 4px 20px ${plan.color}44`,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.75)', fontWeight: 600 }}>TOTAL CALORIES</div>
                  <div style={{ fontSize: 34, fontWeight: 900, color: '#fff' }}>{totalKcal.toLocaleString()}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>kcal · {plan.label}</div>
                </div>
                <div style={{ position: 'relative', width: 64, height: 64 }}>
                  <svg width="64" height="64" viewBox="0 0 64 64">
                    <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="5" />
                    <circle cx="32" cy="32" r="26" fill="none" stroke="#fff" strokeWidth="5"
                      strokeDasharray={`${(totalKcal / 2500) * 163} 163`}
                      strokeLinecap="round" transform="rotate(-90 32 32)" />
                  </svg>
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, color: '#fff', textAlign: 'center', lineHeight: 1.2 }}>
                    {Math.round((totalKcal / 2500) * 100)}%
                  </div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
                {[
                  { label: 'Protein', value: `${totalProtein}g` },
                  { label: 'Carbs', value: `${totalCarbs}g` },
                  { label: 'Fat', value: `${totalFat}g` },
                ].map(m => (
                  <div key={m.label} style={{ textAlign: 'center', padding: '6px', background: 'rgba(255,255,255,0.18)', borderRadius: 10 }}>
                    <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>{m.value}</div>
                    <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.75)' }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Meal list */}
            {plan.meals.map((m, i) => (
              <div key={i}>
                <button onClick={() => setExpandedMeal(expandedMeal === i ? null : i)} style={{
                  width: '100%', background: '#fff',
                  border: `1px solid ${expandedMeal === i ? plan.color + '55' : '#e2d9f3'}`,
                  borderRadius: 14, padding: 14, marginBottom: expandedMeal === i ? 0 : 8,
                  display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', textAlign: 'left',
                  borderBottomLeftRadius: expandedMeal === i ? 0 : 14,
                  borderBottomRightRadius: expandedMeal === i ? 0 : 14,
                  boxShadow: '0 1px 6px rgba(124,58,237,0.05)',
                }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, flexShrink: 0, background: `${plan.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{m.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, color: '#6b5b8a', fontWeight: 600 }}>{m.type}</div>
                    <div style={{ fontSize: 13, color: '#1a0a3c', marginTop: 1 }}>{m.desc}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: plan.color }}>{m.kcal}</div>
                    <div style={{ fontSize: 10, color: '#6b5b8a' }}>kcal</div>
                  </div>
                  <div style={{ fontSize: 12, color: '#9d8cba', marginLeft: 4 }}>{expandedMeal === i ? '▲' : '▼'}</div>
                </button>

                {expandedMeal === i && (
                  <div style={{
                    background: '#fff', border: `1px solid ${plan.color}44`, borderTop: 'none',
                    borderRadius: '0 0 14px 14px', padding: '10px 14px 14px', marginBottom: 8,
                    display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8,
                  }}>
                    {[
                      { label: 'Protein', value: m.protein, color: '#7c3aed' },
                      { label: 'Carbs',   value: m.carbs,   color: '#16a34a' },
                      { label: 'Fat',     value: m.fat,     color: '#d97706' },
                    ].map(macro => (
                      <div key={macro.label} style={{ textAlign: 'center', padding: '8px', background: '#f4f0ff', borderRadius: 8 }}>
                        <div style={{ fontSize: 14, fontWeight: 700, color: macro.color }}>{macro.value}</div>
                        <div style={{ fontSize: 10, color: '#6b5b8a', marginTop: 2 }}>{macro.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Macro bar */}
            <div className="card">
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: '#1a0a3c' }}>Macro Split</div>
              <div style={{ display: 'flex', borderRadius: 8, overflow: 'hidden', height: 12, marginBottom: 8 }}>
                <div style={{ flex: totalProtein * 4, background: '#7c3aed' }} />
                <div style={{ flex: totalCarbs * 4, background: '#16a34a' }} />
                <div style={{ flex: totalFat * 9, background: '#d97706' }} />
              </div>
              <div style={{ display: 'flex', gap: 16 }}>
                {[
                  { label: 'Protein', grams: totalProtein, kcal: totalProtein * 4, color: '#7c3aed' },
                  { label: 'Carbs',   grams: totalCarbs,   kcal: totalCarbs * 4,   color: '#16a34a' },
                  { label: 'Fat',     grams: totalFat,     kcal: totalFat * 9,     color: '#d97706' },
                ].map(m => (
                  <div key={m.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <div style={{ width: 10, height: 10, background: m.color, borderRadius: 2 }} />
                    <span style={{ fontSize: 11, color: '#6b5b8a' }}>{m.label} {m.grams}g ({Math.round((m.kcal / totalKcal) * 100)}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {tab === 'tips' && (
          <>
            <div className="card">
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12, color: '#1a0a3c' }}>💰 Budget Swaps</div>
              <p style={{ fontSize: 12, color: '#6b5b8a', lineHeight: 1.6, marginBottom: 12 }}>Keep nutrition intact at lower cost:</p>
              {[
                { from: 'Paneer',        to: 'Eggs',            save: '₹30',  benefit: 'Same protein',         fe: '🧀', te: '🥚' },
                { from: 'Fruit juice',   to: 'Whole fruit',     save: '₹20',  benefit: '3× more fiber',        fe: '🧃', te: '🍎' },
                { from: 'Protein powder', to: 'Dal + Curd',     save: '₹100', benefit: 'Natural protein',       fe: '🧴', te: '🫙' },
                { from: 'Gym bar',       to: 'Banana + Peanuts', save: '₹50', benefit: 'Better pre-workout',   fe: '🍫', te: '🍌' },
              ].map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 10, background: '#f4f0ff', borderRadius: 10, marginBottom: 8 }}>
                  <span style={{ fontSize: 18 }}>{s.fe}</span>
                  <span style={{ fontSize: 13, color: '#6b5b8a' }}>{s.from}</span>
                  <span style={{ color: '#d4c8f0', fontSize: 14 }}>→</span>
                  <span style={{ fontSize: 18 }}>{s.te}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#16a34a' }}>{s.to}</span>
                  <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#f97316' }}>Save {s.save}</div>
                    <div style={{ fontSize: 10, color: '#6b5b8a' }}>{s.benefit}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="card">
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12, color: '#1a0a3c' }}>⚡ Timing Your Food</div>
              {[
                { timing: '30 min before', foods: 'Banana or 2 biscuits', reason: 'Quick energy for the session', icon: '🏃', color: '#f97316' },
                { timing: 'After workout',  foods: 'Dal / Eggs + Rice',    reason: 'Protein repairs muscle',      icon: '💪', color: '#7c3aed' },
                { timing: 'Before sleep',   foods: 'Curd or warm milk',    reason: 'Slow protein for recovery',   icon: '🌙', color: '#1d4ed8' },
              ].map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', paddingBottom: i < 2 ? 12 : 0, marginBottom: i < 2 ? 12 : 0, borderBottom: i < 2 ? '1px solid #f0ebff' : 'none' }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, flexShrink: 0, background: `${t.color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{t.icon}</div>
                  <div>
                    <div style={{ fontSize: 12, color: t.color, fontWeight: 600 }}>{t.timing}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#1a0a3c', marginTop: 2 }}>{t.foods}</div>
                    <div style={{ fontSize: 11, color: '#6b5b8a', marginTop: 1 }}>{t.reason}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="card">
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12, color: '#1a0a3c' }}>🍽️ Mess Food Guide</div>
              {[
                { tip: "Always take dal — it's your best hostel protein source", icon: '✅' },
                { tip: 'Skip fried items on training days. Take sabzi instead', icon: '✅' },
                { tip: 'Eat curd every day — good protein + gut health',         icon: '✅' },
                { tip: 'Skip second helpings of rice on rest days',              icon: '⚠️' },
                { tip: "Don't skip meals. Even a small plate beats nothing",     icon: '⚠️' },
              ].map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, fontSize: 13 }}>
                  <span>{t.icon}</span>
                  <span style={{ color: '#3a2060', lineHeight: 1.5 }}>{t.tip}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === 'water' && (
          <>
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#1a0a3c' }}>💧 Daily Water Goal</div>
                  <div style={{ fontSize: 12, color: '#6b5b8a', marginTop: 2 }}>2000ml / 8 glasses</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 24, fontWeight: 900, color: '#1d4ed8' }}>{water * 250}ml</div>
                  <div style={{ fontSize: 11, color: '#6b5b8a' }}>{water}/8 glasses</div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, marginBottom: 14 }}>
                {Array.from({ length: 8 }, (_, i) => (
                  <button key={i} onClick={() => setWater(i < water ? i : i + 1)} style={{
                    height: 56, borderRadius: 12,
                    background: i < water ? 'linear-gradient(180deg, #60a5fa, #3b82f6)' : '#f4f0ff',
                    cursor: 'pointer', fontSize: 22,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: `1px solid ${i < water ? '#3b82f6' : '#e2d9f3'}`,
                    transition: 'all 0.2s',
                  }}>
                    {i < water ? '💧' : <span style={{ fontSize: 11, color: '#9d8cba', fontWeight: 600 }}>#{i + 1}</span>}
                  </button>
                ))}
              </div>

              <div className="progress-bar-track" style={{ marginBottom: 8 }}>
                <div className="progress-bar-fill" style={{ width: `${(water / 8) * 100}%`, background: 'linear-gradient(90deg, #3b82f6, #60a5fa)' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#6b5b8a' }}>
                <span>{water * 250}ml consumed</span>
                <span style={{ color: water >= 8 ? '#16a34a' : '#6b5b8a' }}>{water >= 8 ? '✅ Goal reached!' : `${(8 - water) * 250}ml to go`}</span>
              </div>
            </div>

            <div className="card">
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12, color: '#1a0a3c' }}>⏰ Smart Reminders</div>
              {[
                { time: '8:00 AM',  label: 'Morning start — before breakfast', done: true },
                { time: '10:30 AM', label: 'Mid-morning class break',           done: true },
                { time: '1:00 PM',  label: 'Before lunch',                      done: false },
                { time: '3:30 PM',  label: 'Afternoon break',                   done: false },
                { time: '6:00 PM',  label: 'Post workout',                      done: false },
              ].map((r, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: i < 4 ? 10 : 0, marginBottom: i < 4 ? 10 : 0, borderBottom: i < 4 ? '1px solid #f0ebff' : 'none' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', flexShrink: 0, background: r.done ? '#16a34a' : '#e2d9f3' }} />
                  <div style={{ fontSize: 11, color: '#9d8cba', width: 60, flexShrink: 0 }}>{r.time}</div>
                  <div style={{ flex: 1, fontSize: 12, color: r.done ? '#9d8cba' : '#3a2060', textDecoration: r.done ? 'line-through' : 'none' }}>{r.label}</div>
                  {r.done && <span style={{ fontSize: 14, color: '#16a34a' }}>✓</span>}
                </div>
              ))}
            </div>

            <div className="card">
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 10, color: '#1a0a3c' }}>Why It Matters</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {[
                  { icon: '💪', text: 'Muscles are 75% water', color: '#7c3aed' },
                  { icon: '🧠', text: 'Improves focus in class', color: '#1d4ed8' },
                  { icon: '🔥', text: 'Boosts fat metabolism', color: '#f97316' },
                  { icon: '😴', text: 'Better sleep quality', color: '#16a34a' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', padding: 10, background: '#f4f0ff', borderRadius: 10 }}>
                    <span style={{ fontSize: 18 }}>{item.icon}</span>
                    <span style={{ fontSize: 11, color: '#3a2060', lineHeight: 1.4 }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

      </div>
    </div>
  )
}
