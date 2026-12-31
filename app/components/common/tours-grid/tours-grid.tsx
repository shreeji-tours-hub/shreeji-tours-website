import Link from "next/link";
import { MapPin, CalendarDays } from "lucide-react";
import styles from "./tours-grid.module.css";

type Props = {
  tours: any[];
  label?: string;
  title?: string;
  /** Group the cards into collapsible sections by trip start month. */
  groupByMonth?: boolean;
  /** Show the trip start and end dates on each card. */
  showDates?: boolean;
};

type MonthGroup = {
  key: string;
  label: string;
  tours: any[];
};

const NO_DATE_KEY = "no-date";

/* Dates are stored as "YYYY-MM-DD"; read the month from the string
   so the timezone cannot shift it. */
function groupToursByMonth(tours: any[]): MonthGroup[] {
  const groups = new Map<string, MonthGroup>();

  for (const tour of tours) {
    const start: string | undefined = tour.startDate;
    const key = start ? start.slice(0, 7) : NO_DATE_KEY;

    if (!groups.has(key)) {
      groups.set(key, {
        key,
        label: start
          ? new Date(`${key}-01`).toLocaleDateString("en-IN", {
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            })
          : "Dates to be announced",
        tours: [],
      });
    }

    groups.get(key)!.tours.push(tour);
  }

  // Dated months in order, undated tours last.
  return [...groups.values()].sort((a, b) => {
    if (a.key === NO_DATE_KEY) return 1;
    if (b.key === NO_DATE_KEY) return -1;
    return a.key.localeCompare(b.key);
  });
}

const formatShortDate = (value: string) =>
  new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

/* e.g. "25 Jan – 31 Jan 2027". Returns null when no start date is set. */
function formatTripDates(start?: string, end?: string) {
  if (!start) return null;

  if (!end) return `From ${formatShortDate(start)}`;

  return `${formatShortDate(start)} – ${formatShortDate(end)}`;
}

function TourCard({
  tour,
  showDates = false,
}: {
  tour: any;
  showDates?: boolean;
}) {
  const dates = showDates ? formatTripDates(tour.startDate, tour.endDate) : null;

  return (
    <Link
      href={`/tours/${tour.slug?.current}`}
      className={styles.cardLink}
    >
      <div className={styles.card}>
        <div className={styles.imageWrap}>
          <img src={tour.coverImage} alt={tour.title} />

          <span className={styles.duration}>{tour.duration}</span>
        </div>

        <div className={styles.cardBody}>
          <h3>{tour.title}</h3>

          <p className={styles.route}>{tour.location}</p>

          {dates && <p className={styles.tripDates}>{dates}</p>}

          <div className={styles.info}>
            <span>
              <CalendarDays size={15} />
              {tour.duration}
            </span>

            {tour?.tags?.length > 0 && (
              <span>
                <MapPin size={15} />
                {tour.tags[0]}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function ToursGrid({
  tours = [],
  label = "POPULAR PACKAGES",
  title = "Most Popular Tours for Foreigners",
  groupByMonth = false,
  showDates = false,
}: Props) {
  const monthGroups = groupByMonth ? groupToursByMonth(tours) : [];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* =========================
            HEADING
        ========================= */}

        <div className={styles.heading}>
          <span>{label}</span>

          <h2>{title}</h2>

          <div className={styles.decoration}>
            <i />
            <b>◆</b>
            <i />
          </div>
        </div>

        {/* =========================
            TOUR CARDS
        ========================= */}
        {tours.length === 0 ? (
          <div className={styles.noResults}>
            <div className={styles.noResultsIcon}>◆</div>
            <h3>No tours available</h3>
            <p>
              We couldn't find any tour packages at the moment. Please check
              back soon for new packages.
            </p>
            <Link href="/tours" className={styles.noResultsButton}>
              Explore All Tours
            </Link>
          </div>
        ) : groupByMonth ? (
          <div className={styles.monthList}>
            {monthGroups.map((group, index) => (
              <details
                key={group.key}
                className={styles.monthGroup}
                open={index === 0}
              >
                <summary className={styles.monthSummary}>
                  <span>{group.label}</span>

                  <span className={styles.monthCount}>
                    {group.tours.length}{" "}
                    {group.tours.length === 1 ? "tour" : "tours"}
                  </span>
                </summary>

                <div className={styles.grid}>
                  {group.tours.map((tour) => (
                    <TourCard
                      key={tour.slug?.current}
                      tour={tour}
                      showDates={showDates}
                    />
                  ))}
                </div>
              </details>
            ))}
          </div>
        ) : (
          <div className={styles.grid}>
            {tours.map((tour) => (
              <TourCard
                key={tour.slug?.current}
                tour={tour}
                showDates={showDates}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
