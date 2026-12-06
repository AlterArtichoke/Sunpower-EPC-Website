import { useEffect, useRef, useState } from 'react'
import { FaChevronLeft, FaChevronRight, FaPlay, FaVolumeHigh, FaVolumeXmark } from 'react-icons/fa6'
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

const YT_ORIGIN = 'https://www.youtube-nocookie.com'
// Everything YouTube lets us switch off: controls, keyboard, annotations, related videos, full screen.
const ytSrc = (id) =>
  `${YT_ORIGIN}/embed/${id}?enablejsapi=1&mute=1&playsinline=1&controls=0&disablekb=1&fs=0` +
  `&iv_load_policy=3&rel=0&modestbranding=1&cc_load_policy=0&origin=${encodeURIComponent(window.location.origin)}`
// Still frame shown until the video actually starts (vertical thumbnail for Shorts, falls back to the standard one)
const ytThumb = (id) => `https://i.ytimg.com/vi/${id}/oardefault.jpg`
const ytThumbFallback = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`

export default function ReelCarousel({ videos, captions = false }) {
  const n = videos.length
  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(-1) // index of the YouTube video that has begun playing
  const wrapRef = useRef(null)
  const mediaRefs = useRef([]) // <video> or <iframe> per item
  const dotRefs = useRef([])
  const touchX = useRef(null)
  const live = useRef({ active: 0, inView: false, muted: true }) // latest values for event handlers

  const go = (i) => setActive(((i % n) + n) % n)
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // ---- One small "player" interface for both video files and YouTube ----
  const yt = (i, func, args = []) =>
    mediaRefs.current[i]?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), YT_ORIGIN)

  const player = {
    play(i) {
      if (videos[i].youtube) yt(i, 'playVideo')
      else mediaRefs.current[i]?.play().catch(() => {})
    },
    pause(i) {
      if (videos[i].youtube) yt(i, 'pauseVideo')
      else mediaRefs.current[i]?.pause()
    },
    rewind(i) {
      if (videos[i].youtube) yt(i, 'seekTo', [0, true])
      else if (mediaRefs.current[i]?.currentTime) mediaRefs.current[i].currentTime = 0
    },
    mute(i, m) {
      if (videos[i].youtube) yt(i, m ? 'mute' : 'unMute')
      else if (mediaRefs.current[i]) mediaRefs.current[i].muted = m
    },
    isPaused(i) {
      if (videos[i].youtube) return !playing
      return mediaRefs.current[i]?.paused ?? true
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
    setStarted(-1)
  }, [active])

  // Play the centre video while on screen; pause and rewind the others.
  useEffect(() => {
    live.current = { active, inView, muted }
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

  // Messages from YouTube players: playing/paused/ended and progress.
  useEffect(() => {
    const onMessage = (e) => {
      if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin)) return
      const i = mediaRefs.current.findIndex((el) => el?.contentWindow === e.source)
      if (i < 0) return
      let data
      try {
        data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data
      } catch {
        return
      }
      const info = data?.info
      if (!info || i !== live.current.active) return
      if (info.playerState === 1) {
        setPlaying(true)
        setStarted(i)
      }
      if (info.playerState === 2) setPlaying(false)
      if (info.playerState === 0) go(i + 1) // ended: next video
      if (info.currentTime != null && info.duration) setProgress(i, info.currentTime / info.duration)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n])

  // When a YouTube player has loaded: subscribe to its events, and start it if it's due to play.
  const onYouTubeLoad = (i) => {
    const frame = mediaRefs.current[i]
    frame?.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: i, channel: 'widget' }), YT_ORIGIN)
    const { active: a, inView: seen, muted: m } = live.current
    if (i === a) {
      player.mute(i, m)
      if (seen && !reduceMotion()) player.play(i)
    }
  }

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
                <iframe
                  ref={(el) => (mediaRefs.current[i] = el)}
                  className={styles.frame}
                  src={ytSrc(v.youtube)}
                  title={v.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  loading="lazy"
                  onLoad={() => onYouTubeLoad(i)}
                  tabIndex={-1}
                />
              ) : (
                <video
                  ref={(el) => (mediaRefs.current[i] = el)}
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

              {/* YouTube: still frame until the video has actually started, hiding YouTube's loading screen */}
              {v.youtube && (
                <img
                  className={`${styles.thumb} ${started === i ? styles.thumbHidden : ''}`}
                  src={ytThumb(v.youtube)}
                  onError={(e) => {
                    if (!e.currentTarget.src.includes('hqdefault')) e.currentTarget.src = ytThumbFallback(v.youtube)
                  }}
                  alt=""
                  aria-hidden="true"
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
            ref={(el) => (dotRefs.current[i] = el)}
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
