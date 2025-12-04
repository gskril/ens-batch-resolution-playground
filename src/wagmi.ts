import { createConfig, http } from 'wagmi'
import { mainnet } from 'wagmi/chains'

export const wagmiConfigDefault = createConfig({
  chains: [mainnet],
  transports: {
    [mainnet.id]: http('https://ethereum-rpc.publicnode.com'),
  },
})

export const wagmiConfigBatch = createConfig({
  chains: [mainnet],
  transports: {
    [mainnet.id]: http('https://ethereum-rpc.publicnode.com', {
      batch: {
        batchSize: 1024, // wagmi batches 1kb of requests into a multicall request
      },
    }),
  },
})

declare module 'wagmi' {
  interface Register {
    config: typeof wagmiConfigDefault
  }
}
