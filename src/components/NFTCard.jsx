import React, { useState } from 'react'
import { Heart, ExternalLink, ShoppingCart } from 'lucide-react'
import { clsx } from 'clsx'
import BuyModal from './BuyModal'

const NFTCard = ({ nft }) => {
  const [isLiked, setIsLiked] = useState(false)
  const [showBuyModal, setShowBuyModal] = useState(false)

  const handleBuy = () => {
    setShowBuyModal(true)
  }

  return (
    <>
      <div className="bg-surface rounded-lg overflow-hidden shadow-card hover:shadow-lg transition-smooth group">
        {/* NFT Image */}
        <div className="relative aspect-square overflow-hidden">
          <img
            src={nft.image}
            alt={nft.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-slow"
          />
          
          {/* Overlay Actions */}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center space-x-2">
            <button
              onClick={handleBuy}
              className="bg-primary hover:bg-primary/80 text-white p-2 rounded-lg transition-fast"
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
            <button className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-lg transition-fast">
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          {/* Like Button */}
          <button
            onClick={() => setIsLiked(!isLiked)}
            className="absolute top-3 right-3 p-2 bg-black/50 rounded-full transition-fast hover:bg-black/70"
          >
            <Heart
              className={clsx(
                'w-4 h-4 transition-fast',
                isLiked ? 'fill-red-500 text-red-500' : 'text-white'
              )}
            />
          </button>
        </div>

        {/* NFT Info */}
        <div className="p-4">
          <div className="mb-2">
            <h4 className="font-semibold text-white truncate">{nft.name}</h4>
            <p className="text-sm text-gray-400 truncate">{nft.collection}</p>
          </div>

          {nft.isListed && (
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Price</p>
                <p className="font-semibold text-accent">
                  {nft.price} {nft.currency}
                </p>
              </div>
              <button
                onClick={handleBuy}
                className="bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-lg text-sm font-medium transition-fast"
              >
                Buy Now
              </button>
            </div>
          )}

          {!nft.isListed && (
            <div className="text-center py-2">
              <p className="text-sm text-gray-400">Not listed</p>
            </div>
          )}
        </div>
      </div>

      {showBuyModal && (
        <BuyModal
          nft={nft}
          onClose={() => setShowBuyModal(false)}
          onConfirm={() => {
            setShowBuyModal(false)
            // Handle purchase logic here
          }}
        />
      )}
    </>
  )
}

export default NFTCard