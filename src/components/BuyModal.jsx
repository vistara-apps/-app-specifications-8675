import React, { useState } from 'react'
import { X, ShoppingCart, Wallet } from 'lucide-react'
import { useAccount } from 'wagmi'

const BuyModal = ({ nft, onClose, onConfirm }) => {
  const [isProcessing, setIsProcessing] = useState(false)
  const { address, isConnected } = useAccount()

  const handlePurchase = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }

    setIsProcessing(true)
    
    // Simulate transaction processing
    setTimeout(() => {
      setIsProcessing(false)
      alert('Purchase successful! (This is a demo)')
      onConfirm()
    }, 2000)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg max-w-md w-full p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white">Complete Purchase</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-bg rounded-lg transition-fast"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* NFT Preview */}
        <div className="flex items-center space-x-4 mb-6 p-4 bg-bg rounded-lg">
          <img
            src={nft.image}
            alt={nft.name}
            className="w-16 h-16 object-cover rounded-lg"
          />
          <div className="flex-1">
            <h4 className="font-semibold text-white">{nft.name}</h4>
            <p className="text-sm text-gray-400">{nft.collection}</p>
            <p className="text-lg font-semibold text-accent mt-1">
              {nft.price} {nft.currency}
            </p>
          </div>
        </div>

        {/* Transaction Details */}
        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Item price</span>
            <span className="text-white">{nft.price} ETH</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Platform fee (2%)</span>
            <span className="text-white">{(parseFloat(nft.price) * 0.02).toFixed(4)} ETH</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Gas fees</span>
            <span className="text-accent">Free (Gasless)</span>
          </div>
          <hr className="border-gray-700" />
          <div className="flex justify-between font-semibold">
            <span className="text-white">Total</span>
            <span className="text-accent">
              {(parseFloat(nft.price) * 1.02).toFixed(4)} ETH
            </span>
          </div>
        </div>

        {/* Wallet Info */}
        {isConnected ? (
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 mb-6">
            <div className="flex items-center space-x-2">
              <Wallet className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary">
                Connected: {address?.slice(0, 6)}...{address?.slice(-4)}
              </span>
            </div>
          </div>
        ) : (
          <div className="bg-error/10 border border-error/20 rounded-lg p-3 mb-6">
            <p className="text-sm text-error">Please connect your wallet to continue</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <button
            onClick={onClose}
            className="flex-1 border border-gray-600 hover:border-gray-500 text-white px-4 py-3 rounded-lg font-medium transition-fast"
          >
            Cancel
          </button>
          <button
            onClick={handlePurchase}
            disabled={!isConnected || isProcessing}
            className="flex-1 bg-primary hover:bg-primary/80 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-4 py-3 rounded-lg font-medium transition-fast flex items-center justify-center space-x-2"
          >
            {isProcessing ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                <span>Buy Now</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default BuyModal