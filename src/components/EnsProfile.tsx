import { Address, toCoinType } from 'viem'
import { Config, useEnsAvatar, useEnsName } from 'wagmi'
// import { AvatarWithFallback } from './AvatarWithFallback'

export function EnsProfile({
  address,
  config,
  reverseRecordChainId,
}: {
  address: Address
  config: Config
  reverseRecordChainId: number
}) {
  const name = useEnsName({
    address,
    coinType: toCoinType(reverseRecordChainId),
    config,
  })

  // const { data: ensAvatar } = useEnsAvatar({
  //   name: ensName ?? undefined,
  //   config,
  // })

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      {/* <AvatarWithFallback src={ensAvatar} /> */}
      <span>{name.data ?? (name.isLoading ? '' : 'No primary name')}</span>
    </div>
  )
}
