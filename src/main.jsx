import React from 'react'
import ReactDOM from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider } from 'wagmi'
import { RainbowKitProvider, getDefaultConfig } from '@rainbow-me/rainbowkit'
import '@rainbow-me/rainbowkit/styles.css'
import App from './App.jsx'
import './index.css'

// Abstract Testnet configuration
const config = getDefaultConfig({
  appName: 'AbsNFT Marketplace',
  projectId: '9f4bd472c01ba49282b42e5e1874c2af',
  chains: [{
    id: 11124,
    name: 'Abstract Testnet',
    nativeCurrency: {
      decimals: 18,
      name: 'ETH',
      symbol: 'ETH',
    },
    rpcUrls: {
      default: {
        http: ['https://api.abs.xyz/v1'],
      },
      public: {
        http: ['https://api.abs.xyz/v1'],
      },
    },
    blockExplorers: {
      default: { name: 'Abstract Explorer', url: 'https://explorer.abs.xyz' },
    },
  }],
})

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          <App />
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  </React.StrictMode>,
)