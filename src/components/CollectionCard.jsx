import React from 'react'
import { TrendingUp, Users } from 'lucide-react'

const CollectionCard = ({ collection }) => {
  return (
    <div className="bg-surface rounded-lg overflow-hidden shadow-card hover:shadow-lg transition-smooth group cursor-pointer">
      {/* Collection Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={collection.image}
          alt={collection.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Collection Info Overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <h4 className="font-semibold text-white text-lg mb-1">{collection.name}</h4>
          <p className="text-sm text-gray-200 opacity-90">{collection.description}</p>
        </div>
      </div>

      {/* Collection Stats */}
      <div className="p-4">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-xs text-gray-400 mb-1">Floor</p>
            <p className="font-semibold text-accent">{collection.floorPrice} ETH</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Volume</p>
            <p className="font-semibold text-white">{collection.volume} ETH</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Items</p>
            <p className="font-semibold text-white">{collection.items.toLocaleString()}</p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center space-x-1 text-success">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">+12.5%</span>
          </div>
          <div className="flex items-center space-x-1 text-gray-400">
            <Users className="w-4 h-4" />
            <span className="text-sm">1.2k owners</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CollectionCard