import { TbCpu, TbNetwork, TbArrowsVertical, TbWaveSine, TbEngine, TbCloudRain, TbDeviceDesktopAnalytics } from 'react-icons/tb'
import { Tag, CountUp } from './Common.jsx'
import ReelCarousel from './ReelCarousel.jsx'
import styles from './HsatSection.module.css'

/*
 * In-house HSAT (Horizontal Single Axis Tracking) section, shown on the Ground Mounted page
 * before "Technology Partners". Edit the text, figures and videos here.
 */

const figures = [
  { value: 80, label: 'Tracker tables' },
  { value: 12, label: 'Acres' },
  { value: 8000, label: 'Solar panels' },
  { value: 100, suffix: '%', label: 'Designed in-house' },
]

const parts = [
  {
    icon: TbCpu,
    title: 'Tracker Control Unit (TCU)',
    text: 'Every table has its own TCU, controlling its movement. Designed and built in-house by our engineers.',
    badge: 'Made in-house',
  },
  {
    icon: TbNetwork,
    title: 'Network Control Unit (NCU)',
    text: 'Coordinates all the TCUs across the plant, so every table moves as one system. Also designed and built in-house.',
    badge: 'Made in-house',
  },
  {
    icon: TbArrowsVertical,
    title: 'Linear actuators',
    text: 'Turn each table precisely through the day so the panels keep facing the sun.',
  },
  {
    icon: TbWaveSine,
    title: 'Dampers',
    text: 'Absorb wind loads and vibration, protecting the structure and the panels.',
  },
  {
    icon: TbEngine,
    title: 'Motor drive',
    text: 'Delivers smooth, controlled movement across all 80 tables.',
  },
  {
    icon: TbCloudRain,
    title: 'Moisture & wind-speed sensors',
    text: 'Feed live site conditions to the control system around the clock.',
  },
  {
    icon: TbDeviceDesktopAnalytics,
    title: 'SCADA control',
    text: 'Monitors and controls the entire tracker plant from a single system.',
  },
]

// Shown in the reel carousel. `landscape: true` = shown tall at the side, opens out wide in the centre.
// Use `src` for a video file in /public/videos, or `youtube` with the video ID (also works for Shorts).
const videos = [
  { src: '/videos/hsat-timelapse.mp4', title: 'Timelapse: tracker tables following the sun', landscape: true },
  { src: '/videos/hsat-linear-actuator.mp4', title: 'Linear actuator in motion' },
  { youtube: 'rOQx9GSXW60', title: 'Dampers at work' }, // YouTube Short
]

export default function HsatSection() {
  return (
    <section className={styles.hsat} aria-labelledby="hsat-heading">
      <div className={styles.panel} data-reveal>
        <Tag light>In-House R&amp;D</Tag>
        <h2 id="hsat-heading" className={styles.heading}>
          Engineered in-house: our HSAT tracking system
        </h2>
        <p className={styles.intro}>
          A Horizontal Single Axis Tracker turns the panels from east to west through the day, following the sun
          instead of sitting at a fixed angle. Ours was designed entirely by our own engineering team, from the
          mechanical structure to the control electronics, and it is running today on a live plant.
        </p>

        <dl className={styles.figures}>
          {figures.map((f) => (
            <div key={f.label} className={styles.figure}>
              <dt>{f.label}</dt>
              <dd>
                <CountUp value={f.value} />
                {f.suffix && <em>{f.suffix}</em>}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <h3 className="accent-title">What goes into it</h3>
      <ul className={styles.parts}>
        {parts.map(({ icon: Icon, title, text, badge }) => (
          <li key={title} className={styles.part} data-reveal>
            <span className={styles.icon} aria-hidden="true"><Icon /></span>
            <div>
              <h4>
                {title}
                {badge && <span className={styles.badge}>{badge}</span>}
              </h4>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ul>

      <h3 className="accent-title">See it working</h3>
      <ReelCarousel videos={videos} />

      <p className={styles.closing} data-reveal>
        <strong>Innovation is built into how we work.</strong> We invest continuously in research and development, so
        the systems we install are engineered by people who understand them down to the last component.
      </p>
    </section>
  )
}
