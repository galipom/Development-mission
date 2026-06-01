import { useState } from 'react'

interface PreviewImageProps {
  src: string
  alt: string
  className?: string
}

export function PreviewImage({ src, alt, className = '' }: PreviewImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={`flex h-full items-center justify-center rounded-2xl bg-slate-200 text-sm text-slate-600 ${className}`}>
        {alt}
      </div>
    )
  }

  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />
}
