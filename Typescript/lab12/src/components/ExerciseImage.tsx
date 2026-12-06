import { useState } from 'react'

type ExerciseImageProps = {
  src?: string
  alt: string
  fallback: string
  className?: string
  eager?: boolean
}

export function ExerciseImage({
  src,
  alt,
  fallback,
  className = '',
  eager = false,
}: ExerciseImageProps) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return <span className={`exercise-image__fallback ${className}`.trim()}>{fallback}</span>
  }

  return (
    <img
      className={`exercise-image ${className}`.trim()}
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}
