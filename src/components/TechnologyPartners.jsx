import { useEffect, useRef, useState } from "react";
import { FaSolarPanel, FaBolt, FaBatteryFull, FaCarBattery } from "react-icons/fa6";
import styles from "./TechnologyPartners.module.css";

/*
 * Technology partners block for the solution (product) pages.
 * Placed in the left content column, after "Installation Process".
 *
 * Usage (in pages/Product.jsx):
 *   <TechnologyPartners slug={p.slug} />
 *
 * Logos: put brand logo files in /public/images/partners/ using the
 * file names below. If a file is missing, a text wordmark is shown
 * instead, so the section never displays a broken image.
 *
 * Effects (kept subtle): a gentle fade-up when the section scrolls into
 * view, a soft amber spotlight that follows the cursor over each tile,
 * and logos that turn from greyscale to colour on hover.
 * All motion is switched off for users who prefer reduced motion.
 */

const PARTNERS = {
  modules: {
    title: "Solar modules",
    icon: FaSolarPanel,
    note: "Selected for each project on efficiency, degradation warranty and availability.",
    brands: [
      { name: "Adani Solar", logo: "/images/partners/adani-solar.png" },
      { name: "Tata Power Solar", logo: "/images/partners/tata-power-solar.png" },
      { name: "Waaree", logo: "/images/partners/waaree.png" },
      { name: "Sunbond", logo: "/images/partners/sunbond.png" },
    ],
  },
  inverters: {
    title: "Inverters",
    icon: FaBolt,
    note: "Our inverter partner for over five years, across our commissioned systems.",
    brands: [{ name: "KSolare", logo: "/images/partners/ksolare-logo.png" }],
  },
  batteries: {
    title: "Batteries",
    icon: FaBatteryFull,
    note: "Backup storage for homes and small commercial sites.",
    brands: [
      { name: "UTL", logo: "/images/partners/UTL-Solar.png" },
      { name: "Microtek", logo: "/images/partners/microtek-logo.svg" },
      { name: "Exide", logo: "/images/partners/exide.png" },
    ],
  },
  bess: {
    title: "Battery energy storage (BESS)",
    icon: FaCarBattery,
    note: "Storage for peak shaving, backup and higher solar self-consumption at industrial scale.",
    brands: [{ name: "BESSE", logo: "/images/partners/besse.svg" }],
  },
};

// Keyed by the product slugs used in data/site.jsx and the page URLs.
const PAGE_CATEGORIES = {
  "industrial-or-commercial-solar-rooftops": ["modules", "inverters", "bess"],
  "ground-mounted-solar-panels": ["modules", "inverters", "bess"],
  "residential-solar-rooftops": ["modules", "inverters", "batteries"],
};
const DEFAULT_CATEGORIES = ["modules", "inverters"];

// Adds the "visible" class once the section scrolls into view.
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function BrandTile({ name, logo, index }) {
  const [failed, setFailed] = useState(false);

  // Feed the pointer position to CSS for the spotlight.
  const handleMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <li
      className={styles.tile}
      title={name}
      style={{ "--i": index }}
      onPointerMove={handleMove}
    >
      <span className={styles.spotlight} aria-hidden="true" />
      {failed ? (
        <span className={styles.wordmark}>{name}</span>
      ) : (
        <img
          src={logo}
          alt={name}
          className={styles.logo}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </li>
  );
}

export default function TechnologyPartners({ slug }) {
  const categories = PAGE_CATEGORIES[slug] ?? DEFAULT_CATEGORIES;
  const [ref, visible] = useReveal();

  return (
    <section
      ref={ref}
      className={`${styles.section} ${visible ? styles.visible : ""}`}
      aria-labelledby="tech-partners-heading"
    >
      <h2 id="tech-partners-heading" className="accent-title">
        Technology Partners
      </h2>
      <p className={styles.intro}>
        We install equipment from manufacturers with proven field performance
        and established service networks across India.
      </p>

      <div className={styles.groups}>
        {categories.map((key, gi) => {
          const group = PARTNERS[key];
          const Icon = group.icon;
          return (
            <div key={key} className={styles.group} style={{ "--g": gi }}>
              <div className={styles.groupHeader}>
                <span className={styles.icon} aria-hidden="true">
                  <Icon />
                </span>
                <div>
                  <h3 className={styles.groupTitle}>
                    {group.title}
                    <span className={styles.count}>{group.brands.length}</span>
                  </h3>
                  <p className={styles.groupNote}>{group.note}</p>
                </div>
              </div>
              <ul className={styles.tiles}>
                {group.brands.map((brand, i) => (
                  <BrandTile key={brand.name} index={i} {...brand} />
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
