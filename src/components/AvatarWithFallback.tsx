import { useState } from 'react'

type AvatarWithFallbackProps = Omit<
  React.ImgHTMLAttributes<HTMLImageElement>,
  'src'
> & { src: string | null | undefined }

export function AvatarWithFallback({
  src,
  ...imgProps
}: AvatarWithFallbackProps) {
  const [failed, setFailed] = useState(false)

  return (
    <div
      style={{
        backgroundColor: '#eee',
        width: '24px',
        height: '24px',
        borderRadius: '50%',
        overflow: 'hidden',
      }}
    >
      {/* Only render the <img> if it hasn't failed */}
      {!failed && src && (
        <img
          src={src}
          onError={() => {
            console.log('failed to load avatar')
            setFailed(true)
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
          {...imgProps}
        />
      )}
    </div>
  )
}
