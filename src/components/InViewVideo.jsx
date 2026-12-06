import { useEffect, useRef, useState } from 'react'
import { FaPlay, FaVolumeHigh, FaVolumeXmark } from 'react-icons/fa6'
import YouTubePlayer from './YouTubePlayer.jsx'

/*
 * A muted video that plays only while it is on screen and pauses when scrolled away.
 * Works with a video file (`src`) or a YouTube video (`youtube` = video ID).
 * - `controls`: tap to pause/play, play badge while paused, sound button.
 * - `loop` (default on): starts again when it ends.
 * - `vertical`: phone / Shorts video (used for the YouTube still frame and fit).
 * Visitors who have "reduce motion" turned on get no autoplay; with controls they can tap to play.
 */
export default function InViewVideo({ src, youtube, poster, className = '', label, controls = false, loop = true, vertical = false }) {
  const ref = useRef(null) // <video> element or YouTube player handle
  const wrapRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const target = youtube ? wrapRef.current : ref.current
    if (!target) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const obs = new IntersectionObserver(
      ([entry]) => {
        const p = ref.current
        if (!p) return
        if (entry.isIntersecting) {
          youtube ? p.play() : p.play().catch(() => {})
        } else {
          p.pause()
        }
      },
      { threshold: 0.5 }
    )
    obs.observe(target)
    return () => obs.disconnect()
  }, [src, youtube])

  // Plain video file without our own controls: same as before
  if (!youtube && !controls) {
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
        preload="metadata"
      />
    )
  }

  const toggle = () => {
    const p = ref.current
    if (!p) return
    const paused = youtube ? p.isPaused() : p.paused
    if (paused) youtube ? p.play() : p.play().catch(() => {})
    else p.pause()
  }

  const toggleSound = (e) => {
    e.stopPropagation()
    const next = !muted
    setMuted(next)
    if (youtube) ref.current?.setMuted(next)
    else if (ref.current) ref.current.muted = next
  }

  return (
    <div
      ref={wrapRef}
      className={`vid ${youtube ? 'is-yt' : ''} ${className}`}
      onClick={controls ? toggle : undefined}
      role={controls ? 'button' : undefined}
      aria-label={controls ? `${label}: play or pause` : label}
    >
      {youtube ? (
        <YouTubePlayer
          ref={ref}
          id={youtube}
          title={label}
          vertical={vertical}
          poster={poster}
          className="vid__media"
          onPlayingChange={setPlaying}
          onEnded={() => (loop ? ref.current?.restart() : null)}
        />
      ) : (
        <video
          ref={ref}
          className="vid__media"
          src={poster ? src : `${src}#t=0.5`}
          poster={poster}
          title={label}
          muted
          loop={loop}
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      )}

      {controls && !playing && (
        <span className="vid__play" aria-hidden="true"><FaPlay /></span>
      )}
      {controls && (
        <button type="button" className="vid__sound" aria-label={muted ? 'Turn sound on' : 'Turn sound off'} onClick={toggleSound}>
          {muted ? <FaVolumeXmark /> : <FaVolumeHigh />}
        </button>
      )}
    </div>
  )
}
