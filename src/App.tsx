import { useState } from 'react'
import { Address } from 'viem'
import { EnsProfile } from './components/EnsProfile'
import { wagmiConfigBatch, wagmiConfigDefault } from './wagmi'
import { base, mainnet } from 'wagmi/chains'

const addresses: Address[] = [
  '0x179A862703a4adfb29896552DF9e307980D19285',
  '0xe7a863d7cdC48Cc0CcB135c9c0B4c1fafA3a2e69',
  '0xb8c2C29ee19D8307cb7255e1Cd9CbDE883A267d5',
  '0x8e8Db5CcEF88cca9d624701Db544989C996E3216',
  '0x2211d1D0020DAEA8039E46Cf1367962070d77DA9',
  '0x866B3c4994e1416B7C738B9818b31dC246b95eEE',
  '0x5A384227B65FA093DEC03Ec34e111Db80A040615',
  '0x51050ec063d393217B436747617aD1C2285Aeeee',
  '0x534631Bcf33BDb069fB20A93d2fdb9e4D4dD42CF',
  '0xA7860E99e3ce0752D1ac53b974E309fFf80277C6',
  '0xc28de09AD1a20737B92834943558DdfcC88d020D',
  '0xb163A4e39f5CbeC87769D0FEb68169F7C0BA3b5b',
]

const reverseRecordChains = [mainnet, base]

function App() {
  const [component, setComponent] = useState<'default' | 'batch'>()
  const [reverseRecordChainId, setReverseRecordChainId] = useState<number>(1)

  return (
    <>
      <h1>Wagmi Batch Resolution Example</h1>
      <p>Open the network tab to see the requests made with each config.</p>

      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <span>Client config:</span>
        <button
          disabled={!component}
          type="button"
          onClick={() => setComponent(undefined)}
        >
          Reset
        </button>
        <button
          type="button"
          disabled={!!component}
          onClick={() => setComponent('default')}
        >
          Default
        </button>
        <button
          type="button"
          disabled={!!component}
          onClick={() => setComponent('batch')}
        >
          Batch
        </button>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
        <span>Reverse record chain:</span>
        {reverseRecordChains.map((chain) => (
          <button
            key={chain.id}
            type="button"
            disabled={reverseRecordChainId === chain.id}
            onClick={() => setReverseRecordChainId(chain.id)}
          >
            {chain.name}
          </button>
        ))}
      </div>

      {component && (
        <ul>
          {addresses.map((address) => (
            <li key={address} style={{ marginBottom: '0.5rem' }}>
              <EnsProfile
                address={address}
                reverseRecordChainId={reverseRecordChainId}
                config={
                  component === 'default'
                    ? wagmiConfigDefault
                    : wagmiConfigBatch
                }
              />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default App
