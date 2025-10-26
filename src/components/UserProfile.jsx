import React, { useState } from 'react'
import { User, Grid, List, Plus, Settings, Share2 } from 'lucide-react'
import NFTCard from './NFTCard'

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState('owned')
  const [viewMode, setViewMode] = useState('grid')

  // Mock user data
  const userData = {
    address: '0x1234...5678',
    username: 'CryptoArtist',
    bio: 'Digital artist exploring the intersection of technology and creativity on Abstract.',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop&crop=face',
    bannerImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=300&fit=crop',
    stats: {
      owned: 12,
      created: 8,
      collections: 3,
      following: 45,
      followers: 128
    }
  }

  const mockNFTs = [
    {
      id: 1,
      name: 'My First NFT',
      collection: 'Personal Collection',
      image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=400&fit=crop',
      price: '1.5',
      currency: 'ETH',
      isListed: true,
      owner: userData.address
    },
    {
      id: 2,
      name: 'Digital Sunset',
      collection: 'Landscapes',
      image: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=400&h=400&fit=crop',
      price: '0.8',
      currency: 'ETH',
      isListed: false,
      owner: userData.address
    }
  ]

  const tabs = [
    { id: 'owned', label: 'Owned', count: userData.stats.owned },
    { id: 'created', label: 'Created', count: userData.stats.created },
    { id: 'collections', label: 'Collections', count: userData.stats.collections },
    { id: 'activity', label: 'Activity', count: null }
  ]

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="relative">
        {/* Banner */}
        <div className="h-48 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg overflow-hidden">
          <img
            src={userData.bannerImage}
            alt="Profile banner"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Profile Info */}
        <div className="relative -mt-16 px-6">
          <div className="flex flex-col sm:flex-row sm:items-end space-y-4 sm:space-y-0 sm:space-x-6">
            {/* Avatar */}
            <div className="relative">
              <img
                src={userData.avatar}
                alt="Profile"
                className="w-32 h-32 rounded-full border-4 border-surface bg-surface"
              />
            </div>

            {/* User Info */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white">{userData.username}</h2>
                  <p className="text-gray-400 font-mono text-sm">{userData.address}</p>
                  <p className="text-gray-300 mt-2">{userData.bio}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 mt-4 sm:mt-0">
                  <button className="flex items-center space-x-2 bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-lg transition-fast">
                    <Plus className="w-4 h-4" />
                    <span>Create</span>
                  </button>
                  <button className="flex items-center space-x-2 border border-gray-600 hover:border-gray-500 px-4 py-2 rounded-lg transition-fast">
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </button>
                  <button className="p-2 border border-gray-600 hover:border-gray-500 rounded-lg transition-fast">
                    <Settings className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="flex space-x-6 mt-4">
                <div className="text-center">
                  <p className="text-xl font-semibold text-white">{userData.stats.owned}</p>
                  <p className="text-sm text-gray-400">Owned</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-semibold text-white">{userData.stats.created}</p>
                  <p className="text-sm text-gray-400">Created</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-semibold text-white">{userData.stats.followers}</p>
                  <p className="text-sm text-gray-400">Followers</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-semibold text-white">{userData.stats.following}</p>
                  <p className="text-sm text-gray-400">Following</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-700">
        <div className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 border-b-2 transition-fast ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              <span className="font-medium">{tab.label}</span>
              {tab.count !== null && (
                <span className="ml-2 bg-surface px-2 py-1 rounded-full text-xs">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div>
        {/* View Controls */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold capitalize">{activeTab} NFTs</h3>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-fast ${
                viewMode === 'grid' ? 'bg-primary text-white' : 'hover:bg-surface'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-fast ${
                viewMode === 'list' ? 'bg-primary text-white' : 'hover:bg-surface'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* NFT Grid */}
        {mockNFTs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {mockNFTs.map((nft) => (
              <NFTCard key={nft.id} nft={nft} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-gray-300 mb-2">No NFTs Found</h4>
            <p className="text-gray-400 mb-6">Start your collection by creating or buying your first NFT</p>
            <button className="bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-lg font-semibold transition-smooth">
              Explore Marketplace
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default UserProfile