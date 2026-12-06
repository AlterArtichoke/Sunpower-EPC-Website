import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import styles from './YouTubePlayer.module.css'

/*
 * Minimal YouTube player used everywhere on the site.
 * - Everything YouTube allows to be switched off is off: controls, keyboard, annotations,
 *   related videos, full screen. The player ignores the mouse, so YouTube's hover menus stay hidden;
 *   the surrounding component provides its own play/pause and sound controls.
 * - A still frame covers the player until the video actually starts (hides YouTube's loading screen).
 * - The video fills its box like a photo (`cover`), whatever the box's shape.
 * - Controlled through a ref: play(), pause(), rewind(), restart(), setMuted(bool), isPaused().
 *
 * Props: id (YouTube video ID), title, vertical (Shorts / phone videos), poster (optional still frame),
 *        className, onEnded, onProgress(0–1), onPlayingChange(bool)
 */

const ORIGIN = 'https://www.youtube-nocookie.com'

const embedSrc = (id) =>
  `${ORIGIN}/embed/${id}?enablejsapi=1&mute=1&playsinline=1&controls=0&disablekb=1&fs=0` +
  `&iv_load_policy=3&rel=0&modestbranding=1&cc_load_policy=0&origin=${encodeURIComponent(window.location.origin)}`

const thumbFor = (id, vertical) => `https://i.ytimg.com/vi/${id}/${vertical ? 'oardefault' : 'maxresdefault'}.jpg`
const thumbFallback = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`

const YouTubePlayer = forwardRef(function YouTubePlayer(
  { id, title, vertical = false, poster, className = '', onEnded, onProgress, onPlayingChange },
  ref
) {
  const frameRef = useRef(null)
  const loaded = useRef(false)
  const want = useRef({ play: false, muted: true }) // applied as soon as the player has loaded
  const playingRef = useRef(false)
  const [started, setStarted] = useState(false)
  const callbacks = useRef({})
  callbacks.current = { onEnded, onProgress, onPlayingChange }

  const send = (func, args = []) => {
    if (!loaded.current) return
    frameRef.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), ORIGIN)
  }

  useImperativeHandle(ref, () => ({
    play() {
      want.current.play = true
      send('playVideo')
    },
    pause() {
      want.current.play = false
      send('pauseVideo')
    },
    rewind() {
      send('seekTo', [0, true])
      setStarted(false)
    },
    restart() {
      send('seekTo', [0, true])
      want.current.play = true
      send('playVideo')
    },
    setMuted(m) {
      want.current.muted = m
      send(m ? 'mute' : 'unMute')
    },
    isPaused() {
      return !playingRef.current
    },
  }))

  // Events from this player: playing / paused / ended, and progress
  useEffect(() => {
    const onMessage = (e) => {
      if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin)) return
      if (e.source !== frameRef.current?.contentWindow) return
      let data
      try {
        data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data
      } catch {
        return
      }
      const info = data?.info
      if (!info) return
      const { onEnded: ended, onProgress: progress, onPlayingChange: playingChange } = callbacks.current
      if (info.playerState === 1) {
        playingRef.current = true
        setStarted(true)
        playingChange?.(true)
      } else if (info.playerState === 2) {
        playingRef.current = false
        playingChange?.(false)
      } else if (info.playerState === 0) {
        playingRef.current = false
        playingChange?.(false)
        ended?.()
      }
      if (info.currentTime != null && info.duration) progress?.(info.currentTime / info.duration)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  const onLoad = () => {
    loaded.current = true
    frameRef.current?.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id, channel: 'widget' }), ORIGIN)
    send(want.current.muted ? 'mute' : 'unMute')
    if (want.current.play) send('playVideo')
  }

  return (
    <div className={`${styles.wrap} ${className}`} style={{ '--ar': vertical ? 9 / 16 : 16 / 9 }}>
      <iframe
        ref={frameRef}
        className={styles.frame}
        src={embedSrc(id)}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture"
        loading="lazy"
        tabIndex={-1}
        onLoad={onLoad}
      />
      <img
        className={`${styles.thumb} ${started ? styles.hidden : ''}`}
        src={poster || thumbFor(id, vertical)}
        onError={(e) => {
          if (!e.currentTarget.src.includes('hqdefault')) e.currentTarget.src = thumbFallback(id)
        }}
        alt=""
        aria-hidden="true"
      />
    </div>
  )
})

export default YouTubePlayer
