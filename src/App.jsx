import React, { useState } from 'react'
import Onboarding from './components/Onboarding'
import BottomNav from './components/BottomNav'
import HomeScreen from './components/HomeScreen'
import PlanScreen from './components/PlanScreen'
import NutritionScreen from './components/NutritionScreen'
import ProgressScreen from './components/ProgressScreen'
import QuestsScreen from './components/QuestsScreen'
import NearbyScreen from './components/NearbyScreen'
import AskKinScreen from './components/AskKinScreen'
import BMIScreen from './components/BMIScreen'
import TrainerScreen from './components/TrainerScreen'

export default function App() {
  const [onboarded, setOnboarded] = useState(false)
  const [activeTab, setActiveTab] = useState('home')

  if (!onboarded) {
    return (
      <div className="app-shell">
        <Onboarding onComplete={() => setOnboarded(true)} />
      </div>
    )
  }

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':      return <HomeScreen onNavigate={setActiveTab} />
      case 'plan':      return <PlanScreen />
      case 'nutrition': return <NutritionScreen />
      case 'progress':  return <ProgressScreen onNavigate={setActiveTab} />
      case 'quests':    return <QuestsScreen />
      case 'nearby':    return <NearbyScreen />
      case 'askkin':    return <AskKinScreen />
      case 'bmi':       return <BMIScreen onNavigate={setActiveTab} />
      case 'trainer':   return <TrainerScreen onNavigate={setActiveTab} />
      default:          return <HomeScreen onNavigate={setActiveTab} />
    }
  }

  return (
    <div className="app-shell">
      <div className="screen-content">
        {renderScreen()}
      </div>
      <BottomNav active={activeTab} onChange={setActiveTab} />
    </div>
  )
}
