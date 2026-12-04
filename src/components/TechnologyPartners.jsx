import styles from "./TechnologyPartners.module.css";

/*
 * Technology partners block for the solution (product) pages.
 * Place it in the left content column, after "Installation Process"
 * and before "Other Products" / related project content.
 *
 * Usage (in pages/Product.jsx):
 *   <TechnologyPartners slug={p.slug} />
 *
 * Logos: put brand logo files in /public/images/partners/ using the
 * file names below. If a file is missing, a clean text wordmark is shown
 * instead, so the section never displays a broken image.
 */

const PARTNERS = {
  modules: {
    title: "Solar modules",
    note: "Selected for each project on efficiency, degradation warranty and availability.",
    brands: [
      { name: "Adani Solar", logo: "/images/partners/adani-solar.svg" },
      { name: "Tata Power Solar", logo: "/images/partners/tata-power-solar.svg" },
      { name: "Waaree", logo: "/images/partners/waaree.svg" },
      { name: "Sunbond", logo: "/images/partners/sunbond.svg" },
    ],
  },
  inverters: {
    title: "Inverters",
    note: "Our inverter partner for over five years, across our commissioned systems.",
    brands: [{ name: "KSolare", logo: "/images/partners/ksolare.svg" }],
  },
  batteries: {
    title: "Batteries",
    note: "Backup storage for homes and small commercial sites.",
    brands: [
      { name: "UTL", logo: "/images/partners/utl.svg" },
      { name: "Microtek", logo: "/images/partners/microtek.svg" },
      { name: "Exide", logo: "/images/partners/exide.svg" },
    ],
  },
  bess: {
    title: "Battery energy storage (BESS)",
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

function BrandTile({ name, logo }) {
  const handleError = (e) => {
    e.currentTarget.style.display = "none";
    e.currentTarget.nextSibling.style.display = "flex";
  };

  return (
    <li className={styles.tile} title={name}>
      <img
        src={logo}
        alt={name}
        className={styles.logo}
        loading="lazy"
        onError={handleError}
      />
      <span className={styles.wordmark} style={{ display: "none" }}>
        {name}
      </span>
    </li>
  );
}

export default function TechnologyPartners({ slug }) {
  const categories = PAGE_CATEGORIES[slug] ?? DEFAULT_CATEGORIES;

  return (
    <section className={styles.section} aria-labelledby="tech-partners-heading">
      <h2 id="tech-partners-heading" className="accent-title">
        Technology Partners
      </h2>
      <p className={styles.intro}>
        We install equipment from manufacturers with proven field performance
        and established service networks across India.
      </p>

      <div className={styles.groups}>
        {categories.map((key) => {
          const group = PARTNERS[key];
          return (
            <div key={key} className={styles.group}>
              <div className={styles.groupHeader}>
                <h3 className={styles.groupTitle}>{group.title}</h3>
                <p className={styles.groupNote}>{group.note}</p>
              </div>
              <ul className={styles.tiles}>
                {group.brands.map((brand) => (
                  <BrandTile key={brand.name} {...brand} />
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}