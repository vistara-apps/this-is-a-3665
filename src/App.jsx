import React, { useState } from 'react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import ReceiptUpload from './components/ReceiptUpload'
import PantryManagement from './components/PantryManagement'
import MealPlanning from './components/MealPlanning'
import ShoppingList from './components/ShoppingList'
import WasteTracking from './components/WasteTracking'
import { PantryProvider } from './contexts/PantryContext'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveTab} />
      case 'upload':
        return <ReceiptUpload />
      case 'pantry':
        return <PantryManagement />
      case 'meals':
        return <MealPlanning />
      case 'shopping':
        return <ShoppingList />
      case 'waste':
        return <WasteTracking />
      default:
        return <Dashboard onNavigate={setActiveTab} />
    }
  }

  return (
    <PantryProvider>
      <div className="min-h-screen bg-bg">
        <Header activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="pt-20">
          {renderActiveComponent()}
        </main>
      </div>
    </PantryProvider>
  )
}

export default App