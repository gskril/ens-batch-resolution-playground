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
        wait: 50, // batch rpc requests that happen within 10ms of each other
      },
    }),
  },
})

declare module 'wagmi' {
  interface Register {
    config: typeof wagmiConfigDefault
  }
}
