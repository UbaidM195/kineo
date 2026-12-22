import React from 'react'

const tabs = [
  { id: 'home',      label: 'Home',    icon: '🏠' },
  { id: 'plan',      label: 'Plan',    icon: '📅' },
  { id: 'nutrition', label: 'Diet',    icon: '🥗' },
  { id: 'progress',  label: 'Track',   icon: '📊' },
  { id: 'quests',    label: 'Quests',  icon: '🏆' },
  { id: 'nearby',    label: 'Nearby',  icon: '📍' },
  { id: 'askkin',    label: 'Kin',     icon: '🤖' },
]

export default function BottomNav({ active, onChange }) {
  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '100%',
      maxWidth: 430,
      background: 'rgba(255,255,255,0.97)',
      borderTop: '1px solid #e2d9f3',
      display: 'flex',
      zIndex: 50,
      paddingBottom: 'env(safe-area-inset-bottom)',
      backdropFilter: 'blur(12px)',
    }}>
      {tabs.map(tab => {
        const isActive = active === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '8px 2px 7px',
              gap: 2,
              transition: 'opacity 0.15s',
              position: 'relative',
            }}
          >
            {isActive && (
              <div style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 32,
                height: 2,
                background: '#7c3aed',
                borderRadius: '0 0 2px 2px',
              }} />
            )}
            <div style={{
              fontSize: 19,
              filter: isActive ? 'none' : 'grayscale(1) opacity(0.45)',
              transform: isActive ? 'scale(1.15)' : 'scale(1)',
              transition: 'transform 0.2s',
              marginTop: 4,
            }}>{tab.icon}</div>
            <span style={{
              fontSize: 9,
              fontWeight: isActive ? 700 : 400,
              color: isActive ? '#7c3aed' : '#9d8cba',
              letterSpacing: 0.3,
            }}>{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
