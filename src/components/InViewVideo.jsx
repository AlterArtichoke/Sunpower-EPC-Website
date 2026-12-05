import { useEffect, useRef } from 'react'

/*
 * A muted video that plays only while it is on screen and pauses when scrolled away.
 * Nothing but a small preview is downloaded until it first comes into view.
 * Visitors who have "reduce motion" turned on get no autoplay; they can still press play.
 */
export default function InViewVideo({ src, poster, className, label, controls = false, loop = true }) {
  const ref = useRef(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.5 }
    )
    obs.observe(video)
    return () => obs.disconnect()
  }, [src])

  return (
    <video
      ref={ref}
      className={className}
      src={poster ? src : `${src}#t=0.5`}
      poster={poster}
      aria-label={label}
      title={label}
      muted
      loop={loop}
      playsInline
      controls={controls}
      preload="metadata"
    />
  )
}
