import { useEffect, useRef, useState } from 'react'
import { FaChevronLeft, FaChevronRight, FaPlay, FaVolumeHigh, FaVolumeXmark } from 'react-icons/fa6'
import YouTubePlayer from './YouTubePlayer.jsx'
import styles from './ReelCarousel.module.css'

/*
 * Carousel for vertical (phone) videos.
 * One large video in the centre, the neighbours peeking in smaller on each side.
 * - Plays (muted) only while the carousel is on screen; when a video ends, the next one slides in.
 * - Arrows, swipe, dots (which fill up as the current video plays) or clicking a side video to move.
 * - Tap the centre video to pause/play; the speaker button turns sound on.
 * - A video marked `landscape: true` shows as a tall card at the side and opens out to
 *   full landscape when it reaches the centre.
 * - A video can be a file (`src: '/videos/x.mp4'`) or a YouTube video / Short (`youtube: 'VIDEO_ID'`).
 * - `captions` shows the centre video's title underneath.
 * Visitors with "reduce motion" turned on get no autoplay; they can tap to play.
 */


export default function ReelCarousel({ videos, captions = false }) {
  const n = videos.length
  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(false)
  const wrapRef = useRef(null)
  const mediaRefs = useRef([]) // <video> element or YouTube player handle per item
  const dotRefs = useRef([])
  const touchX = useRef(null)

  const go = (i) => setActive(((i % n) + n) % n)
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches


  // ---- One small "player" interface for both video files and YouTube ----
  const player = {
    play(i) {
      const m = mediaRefs.current[i]
      if (videos[i].youtube) m?.play()
      else m?.play().catch(() => {})
    },
    pause(i) {
      mediaRefs.current[i]?.pause()
    },
    rewind(i) {
      const m = mediaRefs.current[i]
      if (videos[i].youtube) m?.rewind()
      else if (m?.currentTime) m.currentTime = 0
    },
    mute(i, muteIt) {
      const m = mediaRefs.current[i]
      if (videos[i].youtube) m?.setMuted(muteIt)
      else if (m) m.muted = muteIt
    },
    isPaused(i) {
      const m = mediaRefs.current[i]
      if (videos[i].youtube) return m?.isPaused() ?? true
      return m?.paused ?? true
    },
  }

  const setProgress = (i, p) => dotRefs.current[i]?.style.setProperty('--p', p)

  // Is the carousel on screen?
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // New centre video starts as "not playing" until it actually starts.
  useEffect(() => {
    setPlaying(false)
  }, [active])

  // Play the centre video while on screen; pause and rewind the others.
  useEffect(() => {
    videos.forEach((v, i) => {
      if (i === active) {
        player.mute(i, muted)
        if (inView && !reduceMotion()) player.play(i)
        else if (!inView) player.pause(i)
      } else {
        player.pause(i)
        player.rewind(i)
        setProgress(i, 0)
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, inView, muted])


  const togglePlay = () => {
    if (player.isPaused(active)) player.play(active)
    else player.pause(active)
  }

  const onTouchStart = (e) => (touchX.current = e.touches[0].clientX)
  const onTouchEnd = (e) => {
    if (touchX.current == null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1))
    touchX.current = null
  }

  return (
    <div className={styles.reel} ref={wrapRef} aria-roledescription="carousel" aria-label="Project videos">
      <div
        className={`${styles.stage} ${videos[active]?.landscape && inView ? styles.wideActive : ''}`}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {videos.map((v, i) => {
          // Position relative to the active video, wrapping around (…, -1, 0, +1, …)
          let d = i - active
          if (d > n / 2) d -= n
          if (d < -n / 2) d += n
          const isActive = d === 0
          const far = Math.abs(d) > 1
          // Landscape videos open out only once the carousel is on screen
          const wide = isActive && v.landscape && inView
          const key = v.src || v.youtube

          return (
            <div
              key={key}
              className={`${styles.card} ${isActive ? styles.active : ''} ${wide ? styles.wide : ''}`}
              style={{
                transform: `translateX(calc(${d} * var(--shift))) scale(${isActive ? 1 : 0.78})`,
                opacity: isActive ? 1 : far ? 0 : 0.6,
                zIndex: 10 - Math.abs(d),
                pointerEvents: far ? 'none' : 'auto',
              }}
              onClick={() => (isActive ? togglePlay() : go(i))}
              aria-hidden={!isActive}
            >
              {v.youtube ? (
                <YouTubePlayer
                  ref={(el) => { mediaRefs.current[i] = el }}
                  id={v.youtube}
                  title={v.title}
                  vertical={!v.landscape}
                  className={styles.yt}
                  onPlayingChange={(p) => i === active && setPlaying(p)}
                  onEnded={() => i === active && go(i + 1)}
                  onProgress={(p) => setProgress(i, p)}
                />
              ) : (
                <video
                  ref={(el) => { mediaRefs.current[i] = el }}
                  src={`${v.src}#t=0.5`}
                  aria-label={v.title}
                  title={v.title}
                  muted
                  playsInline
                  preload="metadata"
                  onPlay={() => isActive && setPlaying(true)}
                  onPause={() => isActive && setPlaying(false)}
                  onEnded={() => isActive && go(i + 1)}
                  onTimeUpdate={(e) => {
                    const t = e.currentTarget
                    if (t.duration) setProgress(i, t.currentTime / t.duration)
                  }}
                />
              )}

              {/* Side cards: a clear layer catches the click (an embedded player would swallow it) */}
              {!isActive && <span className={styles.shield} aria-hidden="true" />}

              {isActive && !playing && (
                <span className={styles.playBadge} aria-hidden="true"><FaPlay /></span>
              )}
              {isActive && (
                <button
                  type="button"
                  className={styles.sound}
                  aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
                  onClick={(e) => {
                    e.stopPropagation()
                    setMuted((m) => !m)
                  }}
                >
                  {muted ? <FaVolumeXmark /> : <FaVolumeHigh />}
                </button>
              )}
            </div>
          )
        })}

        <button type="button" className={`${styles.arrow} ${styles.prev}`} aria-label="Previous video" onClick={() => go(active - 1)}>
          <FaChevronLeft />
        </button>
        <button type="button" className={`${styles.arrow} ${styles.next}`} aria-label="Next video" onClick={() => go(active + 1)}>
          <FaChevronRight />
        </button>
      </div>

      {captions && (
        <p className={styles.caption} aria-live="polite">
          {videos[active]?.title}
        </p>
      )}

      <div className={styles.dots}>
        {videos.map((v, i) => (
          <button
            key={v.src || v.youtube}
            type="button"
            ref={(el) => { dotRefs.current[i] = el }}
            className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
            aria-label={`Video ${i + 1} of ${n}`}
            aria-current={i === active}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </div>
  )
}
