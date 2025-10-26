import React, { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import HomePage from './components/HomePage'
import UserProfile from './components/UserProfile'
import CreateCollection from './components/CreateCollection'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('home')
  
  const renderCurrentView = () => {
    switch (currentView) {
      case 'profile':
        return <UserProfile />
      case 'create':
        return <CreateCollection />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="min-h-screen bg-bg text-text-light">
      <Header />
      <div className="flex">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
        <main className="flex-1 p-6">
          {renderCurrentView()}
        </main>
      </div>
    </div>
  )
}

export default App