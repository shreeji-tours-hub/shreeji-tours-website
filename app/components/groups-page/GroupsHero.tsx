import Link from "next/link";
import { CalendarDays } from "lucide-react";
import styles from "./GroupsHero.module.css";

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
          <Link href="/groups" className={styles.chipPrimary}>
            <CalendarDays size={17} />
            2027 Tours
          </Link>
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
