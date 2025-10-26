import React from 'react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Search, Bell, Settings } from 'lucide-react'

const Header = () => {
  return (
    <header className="bg-surface border-b border-gray-800 px-6 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
            <span className="text-bg font-bold text-sm">A</span>
          </div>
          <h1 className="text-xl font-semibold text-white">AbsNFT</h1>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search collections, NFTs, and creators..."
              className="w-full bg-bg border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-text-light placeholder-gray-400 focus:outline-none focus:border-primary transition-fast"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-bg rounded-lg transition-fast">
            <Bell className="w-5 h-5 text-gray-400" />
          </button>
          <button className="p-2 hover:bg-bg rounded-lg transition-fast">
            <Settings className="w-5 h-5 text-gray-400" />
          </button>
          <ConnectButton />
        </div>
      </div>
    </header>
  )
}

export default Header