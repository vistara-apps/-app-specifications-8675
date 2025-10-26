import React, { useState } from 'react'
import { Upload, Image as ImageIcon, Info } from 'lucide-react'
import { useAccount } from 'wagmi'

const CreateCollection = () => {
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    description: '',
    royaltyPercentage: 5,
    category: 'art'
  })
  const [isCreating, setIsCreating] = useState(false)
  const { address, isConnected } = useAccount()

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }

    setIsCreating(true)
    
    // Simulate collection creation
    setTimeout(() => {
      setIsCreating(false)
      alert('Collection created successfully! (This is a demo)')
      setFormData({
        name: '',
        symbol: '',
        description: '',
        royaltyPercentage: 5,
        category: 'art'
      })
    }, 2000)
  }

  const categories = [
    { value: 'art', label: 'Art' },
    { value: 'photography', label: 'Photography' },
    { value: 'music', label: 'Music' },
    { value: 'video', label: 'Video' },
    { value: 'gaming', label: 'Gaming' },
    { value: 'collectibles', label: 'Collectibles' },
    { value: 'utility', label: 'Utility' },
    { value: 'other', label: 'Other' }
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Create New Collection</h2>
        <p className="text-gray-400">
          Deploy a new NFT collection on Abstract Testnet with gasless transactions
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Collection Image */}
        <div className="bg-surface rounded-lg p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Collection Image</h3>
          <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-gray-500 transition-fast">
            <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-300 mb-2">Upload collection image</p>
            <p className="text-sm text-gray-400 mb-4">PNG, JPG, GIF up to 10MB</p>
            <button
              type="button"
              className="bg-primary hover:bg-primary/80 text-white px-6 py-2 rounded-lg transition-fast inline-flex items-center space-x-2"
            >
              <Upload className="w-4 h-4" />
              <span>Choose File</span>
            </button>
          </div>
        </div>

        {/* Basic Information */}
        <div className="bg-surface rounded-lg p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Basic Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Collection Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter collection name"
                className="w-full bg-bg border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-primary transition-fast"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Symbol *
              </label>
              <input
                type="text"
                name="symbol"
                value={formData.symbol}
                onChange={handleInputChange}
                placeholder="e.g., ABC"
                className="w-full bg-bg border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-primary transition-fast"
                required
              />
            </div>
          </div>
          
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe your collection..."
              rows={4}
              className="w-full bg-bg border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-primary transition-fast resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full bg-bg border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-fast"
              >
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Royalty Percentage
              </label>
              <input
                type="number"
                name="royaltyPercentage"
                value={formData.royaltyPercentage}
                onChange={handleInputChange}
                min="0"
                max="10"
                step="0.1"
                className="w-full bg-bg border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-fast"
              />
              <p className="text-xs text-gray-400 mt-1">Suggested: 0%, 2.5%, 5%, 10%</p>
            </div>
          </div>
        </div>

        {/* Deployment Info */}
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <Info className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="text-primary font-semibold mb-2">Gasless Deployment</h4>
              <p className="text-sm text-gray-300">
                Your collection will be deployed on Abstract Testnet using Account Abstraction. 
                No gas fees required - the transaction will be processed by our relayer service.
              </p>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-400">
            {isConnected ? (
              <span>Connected: {address?.slice(0, 6)}...{address?.slice(-4)}</span>
            ) : (
              <span className="text-error">Please connect your wallet</span>
            )}
          </div>
          <button
            type="submit"
            disabled={!isConnected || isCreating || !formData.name || !formData.symbol}
            className="bg-primary hover:bg-primary/80 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-8 py-3 rounded-lg font-semibold transition-fast flex items-center space-x-2"
          >
            {isCreating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Creating Collection...</span>
              </>
            ) : (
              <span>Create Collection</span>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateCollection