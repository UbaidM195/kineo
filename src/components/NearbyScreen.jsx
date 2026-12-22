import React, { useState } from 'react'

const locations = [
  { id: 1, name: 'BMSIT Ground', distance: '50m', cost: 'Free', paid: false, rating: 4.5, tags: ['Running', 'Football'], emoji: '🏟️' },
  { id: 2, name: 'Yelahanka Sports Complex', distance: '1.2 km', cost: 'Free', paid: false, rating: 4.2, tags: ['Gym', 'Basketball'], emoji: '🏀' },
  { id: 3, name: 'Fit Zone Gym', distance: '800m', cost: '₹500/mo', paid: true, rating: 4.4, tags: ['Weights', 'Cardio'], emoji: '🏋️' },
  { id: 4, name: 'Nehru Park', distance: '600m', cost: 'Free', paid: false, rating: 4.1, tags: ['Jogging', 'Yoga'], emoji: '🌳' },
]

const filters = ['All', 'Free', 'Gym', 'Park', 'Ground']

function Stars({ rating }) {
  return (
    <span style={{ fontSize: 11, color: '#d97706' }}>
      {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
      <span style={{ color: '#6b5b8a', marginLeft: 4 }}>{rating}</span>
    </span>
  )
}

export default function NearbyScreen() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = locations.filter(loc => {
    if (activeFilter === 'All') return true
    if (activeFilter === 'Free') return !loc.paid
    return loc.tags.some(t => t.toLowerCase().includes(activeFilter.toLowerCase())) ||
      loc.name.toLowerCase().includes(activeFilter.toLowerCase())
  })

  return (
    <div>
      <div className="screen-header">
        <h1>Nearby Spaces 📍</h1>
        <p>Places to exercise near BMSIT&M</p>
      </div>

      {/* Map placeholder */}
      <div style={{ padding: '0 16px 16px' }}>
        <div style={{
          background: 'linear-gradient(135deg, #ede8ff, #f4f0ff)',
          border: '1px solid #e2d9f3',
          borderRadius: 16, height: 180,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          gap: 8, position: 'relative', overflow: 'hidden',
          boxShadow: '0 2px 12px rgba(124,58,237,0.08)',
        }}>
          {/* Grid lines */}
          <div style={{ position: 'absolute', inset: 0, opacity: 0.2 }}>
            {[...Array(8)].map((_, i) => (
              <div key={i} style={{ position: 'absolute', top: `${i * 25}px`, left: 0, right: 0, height: 1, background: '#7c3aed' }} />
            ))}
            {[...Array(10)].map((_, i) => (
              <div key={i} style={{ position: 'absolute', left: `${i * 42}px`, top: 0, bottom: 0, width: 1, background: '#7c3aed' }} />
            ))}
          </div>
          {[
            { left: '30%', top: '40%' },
            { left: '55%', top: '60%' },
            { left: '70%', top: '30%' },
            { left: '45%', top: '70%' },
          ].map((pos, i) => (
            <div key={i} style={{
              position: 'absolute', ...pos,
              width: 18, height: 18, borderRadius: '50% 50% 50% 0',
              transform: 'rotate(-45deg)',
              background: i === 0 ? '#f97316' : '#7c3aed',
              boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
            }} />
          ))}
          <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
            <div style={{ fontSize: 24 }}>🗺️</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#1a0a3c' }}>Map View</div>
            <div style={{ fontSize: 12, color: '#6b5b8a' }}>Yelahanka, Bengaluru</div>
          </div>
        </div>
      </div>

      {/* Filter chips */}
      <div style={{ padding: '0 16px 16px', display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none' }}>
        {filters.map(f => (
          <button key={f} onClick={() => setActiveFilter(f)} style={{
            background: activeFilter === f ? '#7c3aed' : '#fff',
            border: `1px solid ${activeFilter === f ? '#7c3aed' : '#e2d9f3'}`,
            color: activeFilter === f ? '#fff' : '#6b5b8a',
            borderRadius: 99, padding: '6px 14px',
            fontSize: 13, fontWeight: 600, cursor: 'pointer',
            whiteSpace: 'nowrap', flexShrink: 0,
            boxShadow: activeFilter === f ? '0 2px 8px rgba(124,58,237,0.3)' : 'none',
            transition: 'all 0.2s',
          }}>{f}</button>
        ))}
      </div>

      {/* Location cards */}
      <div style={{ padding: '0 16px' }}>
        {filtered.map(loc => (
          <div key={loc.id} className="card">
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 10 }}>
              <div style={{
                width: 46, height: 46, borderRadius: 12, flexShrink: 0,
                background: 'rgba(124,58,237,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 24,
              }}>{loc.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: '#1a0a3c' }}>{loc.name}</div>
                <Stars rating={loc.rating} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
              <span className="badge badge-purple">📍 {loc.distance}</span>
              <span className={`badge ${loc.paid ? 'badge-orange' : 'badge-green'}`}>
                {loc.paid ? '💰' : '✓'} {loc.cost}
              </span>
              {loc.tags.map(t => (
                <span key={t} className="badge badge-gray">{t}</span>
              ))}
            </div>

            <button className="btn-outline" style={{ width: '100%' }}>🧭 Get Directions →</button>
          </div>
        ))}
      </div>
    </div>
  )
}
