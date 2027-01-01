import Link from "next/link";

import { getUpcomingGroupTours } from "@/app/controller/tour.controller";
import styles from "./group-tours-marquee.module.css";

/* Each half of the track needs enough items to be wider than a large screen. */
const MIN_ITEMS = 10;

/* Dates are stored as "YYYY-MM-DD"; format in UTC so the day never shifts. */
const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

/* Scrolling strip below the navbar that promotes upcoming group tours. */
export default async function GroupToursMarquee() {
  const tours = await getUpcomingGroupTours();

  if (tours.length === 0) return null;

  const repeats = Math.ceil(MIN_ITEMS / tours.length);

  // Two identical halves: sliding by exactly one half makes the loop seamless.
  // Only the first copy of each tour is exposed to keyboards and screen readers.
  const copies = Array.from({ length: repeats * 2 }, (_, index) => index);

  return (
    <div className={styles.wrapper}>
      <div className={styles.bar} role="region" aria-label="Upcoming group tours">
        <div
          className={styles.track}
          style={{ animationDuration: `${repeats * tours.length * 7}s` }}
        >
          {copies.map((copy) => (
            <ul
              key={copy}
              className={copy === 0 ? undefined : styles.copy}
              aria-hidden={copy > 0 || undefined}
            >
              {tours.map((tour) => (
                <li key={tour.slug}>
                  <Link
                    href={`/tours/${tour.slug}`}
                    tabIndex={copy > 0 ? -1 : undefined}
                  >
                    {tour.title} Group Tour
                    {tour.startDate && <span>{formatDate(tour.startDate)}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
