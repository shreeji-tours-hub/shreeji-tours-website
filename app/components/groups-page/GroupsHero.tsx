import Link from "next/link";
import { CalendarDays, Globe2, Sparkles, Users } from "lucide-react";
import styles from "./GroupsHero.module.css";

const chips = [
  { label: "2027 Tours", href: "/groups", icon: CalendarDays, primary: true },
  { label: "Spiritual Tours", href: "/groups?tourType=Spiritual", icon: Sparkles },
  { label: "Family Tours", href: "/groups", icon: Users },
  { label: "International Tours", href: "/international-tours", icon: Globe2 },
];

export default function GroupsHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <span className={styles.eyebrow}>POPULAR GROUP TOURS</span>

        <h1>
          Explore Our
          <br />
          Group Tours
        </h1>

        <p>
          Discover India &amp; beyond with comfortable group travel, carefully
          planned itineraries and senior-friendly service.
        </p>

        <div className={styles.chips}>
          {chips.map(({ label, href, icon: Icon, primary }) => (
            <Link
              key={label}
              href={href}
              className={primary ? styles.chipPrimary : styles.chip}
            >
              <Icon size={17} />
              {label}
            </Link>
          ))}
        </div>
      </div>

      <div className={styles.imageWrap}>
        <img
          src="/images/groups-hero.webp"
          alt="Temples in front of snow-capped mountains"
          className={styles.image}
        />
      </div>
    </section>
  );
}
