import React from 'react'
import { Home, TrendingUp, Star, User, Plus, Grid, Activity } from 'lucide-react'
import { clsx } from 'clsx'

const Sidebar = ({ currentView, onViewChange }) => {
  const menuItems = [
    { id: 'home', label: 'Marketplace', icon: Home },
    { id: 'trending', label: 'Trending', icon: TrendingUp },
    { id: 'featured', label: 'Featured', icon: Star },
    { id: 'collections', label: 'Collections', icon: Grid },
    { id: 'activity', label: 'Activity', icon: Activity },
  ]

  const userItems = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'create', label: 'Create', icon: Plus },
  ]

  return (
    <aside className="w-64 bg-surface border-r border-gray-800 p-4 h-screen sticky top-0">
      <nav className="space-y-6">
        {/* Main Navigation */}
        <div>
          <h3 className="text-xs uppercase tracking-wider text-gray-400 mb-3">Marketplace</h3>
          <ul className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onViewChange(item.id)}
                    className={clsx(
                      'w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-fast',
                      currentView === item.id
                        ? 'bg-primary text-white'
                        : 'text-gray-300 hover:bg-bg hover:text-white'
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        {/* User Actions */}
        <div>
          <h3 className="text-xs uppercase tracking-wider text-gray-400 mb-3">Account</h3>
          <ul className="space-y-1">
            {userItems.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onViewChange(item.id)}
                    className={clsx(
                      'w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-fast',
                      currentView === item.id
                        ? 'bg-primary text-white'
                        : 'text-gray-300 hover:bg-bg hover:text-white'
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </nav>
    </aside>
  )
}

export default Sidebar