import React, { useState } from 'react'
import NFTCard from './NFTCard'
import CollectionCard from './CollectionCard'
import { TrendingUp, Filter, Grid } from 'lucide-react'

const HomePage = () => {
  const [viewMode, setViewMode] = useState('grid')
  
  // Mock data for demo
  const featuredCollections = [
    {
      id: 1,
      name: 'Abstract Beings',
      description: 'Unique digital beings living on Abstract',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop',
      floorPrice: '0.5',
      volume: '145.8',
      items: 5000
    },
    {
      id: 2,
      name: 'Cosmic Crystals',
      description: 'Mystical crystals from distant galaxies',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
      floorPrice: '0.8',
      volume: '98.3',
      items: 3333
    },
    {
      id: 3,
      name: 'Digital Landscapes',
      description: 'Breathtaking AI-generated landscapes',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
      floorPrice: '1.2',
      volume: '234.7',
      items: 2500
    }
  ]

  const trendingNFTs = [
    {
      id: 1,
      name: 'Abstract Being #1337',
      collection: 'Abstract Beings',
      image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=400&fit=crop',
      price: '2.5',
      currency: 'ETH',
      isListed: true,
      owner: '0x1234...5678'
    },
    {
      id: 2,
      name: 'Cosmic Crystal #42',
      collection: 'Cosmic Crystals',
      image: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=400&h=400&fit=crop',
      price: '1.8',
      currency: 'ETH',
      isListed: true,
      owner: '0x8765...4321'
    },
    {
      id: 3,
      name: 'Digital Vista #001',
      collection: 'Digital Landscapes',
      image: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=400&h=400&fit=crop',
      price: '3.2',
      currency: 'ETH',
      isListed: true,
      owner: '0x9999...1111'
    },
    {
      id: 4,
      name: 'Abstract Being #777',
      collection: 'Abstract Beings',
      image: 'https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?w=400&h=400&fit=crop',
      price: '0.9',
      currency: 'ETH',
      isListed: true,
      owner: '0x2222...8888'
    },
    {
      id: 5,
      name: 'Cosmic Crystal #888',
      collection: 'Cosmic Crystals',
      image: 'https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=400&h=400&fit=crop',
      price: '1.5',
      currency: 'ETH',
      isListed: true,
      owner: '0x5555...3333'
    },
    {
      id: 6,
      name: 'Digital Vista #256',
      collection: 'Digital Landscapes',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
      price: '2.1',
      currency: 'ETH',
      isListed: true,
      owner: '0x7777...9999'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg p-8 text-center">
        <h2 className="text-4xl font-bold mb-4">Discover Extraordinary NFTs</h2>
        <p className="text-xl text-gray-300 mb-6">
          Explore the next generation of digital art on Abstract Testnet
        </p>
        <div className="flex justify-center space-x-4">
          <button className="bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-lg font-semibold transition-smooth shadow-button">
            Explore Collections
          </button>
          <button className="border border-gray-600 hover:border-gray-500 px-6 py-3 rounded-lg font-semibold transition-smooth">
            Create NFT
          </button>
        </div>
      </div>

      {/* Featured Collections */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-semibold">Featured Collections</h3>
          <button className="text-primary hover:text-accent transition-fast">View All</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCollections.map((collection) => (
            <CollectionCard key={collection.id} collection={collection} />
          ))}
        </div>
      </section>

      {/* Trending NFTs */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-6 h-6 text-accent" />
            <h3 className="text-2xl font-semibold">Trending NFTs</h3>
          </div>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 text-gray-400 hover:text-white transition-fast">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
            <button 
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              className="p-2 hover:bg-surface rounded-lg transition-fast"
            >
              <Grid className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {trendingNFTs.map((nft) => (
            <NFTCard key={nft.id} nft={nft} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default HomePage