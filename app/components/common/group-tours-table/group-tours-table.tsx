import styles from "./group-tours-table.module.css";
import headingStyles from "../tours-grid/tours-grid.module.css";

export type GroupTourRow = {
  _id?: string;
  title: string;
  slug?: { current?: string };
  location?: string;
  startDate?: string;
  endDate?: string;
  durationInDays?: number;
  highlights?: string[];
  overview?: string;
  pricing?: { pricePerPerson?: number; currency?: string }[];
  registrationLink?: string;
  coverImage?: string;
};

type Props = {
  tours: GroupTourRow[];
  label?: string;
  title?: string;
};

/* Dates are stored as "YYYY-MM-DD"; format in UTC so the day never shifts. */
const dayMonth = (value: string) =>
  new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });

const dayMonthYear = (value: string) =>
  new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

function formatTourDate(start?: string, end?: string) {
  if (!start) return "To be announced";
  if (!end) return dayMonthYear(start);

  const sameYear = start.slice(0, 4) === end.slice(0, 4);

  return sameYear
    ? `${dayMonth(start)} – ${dayMonthYear(end)}`
    : `${dayMonthYear(start)} – ${dayMonthYear(end)}`;
}

function formatMonth(start?: string) {
  if (!start) return "To be announced";

  return new Date(`${start.slice(0, 7)}-01`).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/* "7 days" becomes "6N / 7D", as shown in the group tour sheet. */
function formatNightsDays(days?: number) {
  if (!days || days < 1) return "—";

  return `${days - 1}N / ${days}D`;
}

function formatCost(option?: { pricePerPerson?: number; currency?: string }) {
  if (!option || option.pricePerPerson == null) return "—";

  const amount = Number(option.pricePerPerson).toLocaleString("en-IN");
  const currency = option.currency ?? "INR";
  const prefix = currency === "INR" ? "₹" : `${currency} `;

  return `${prefix}${amount} pp`;
}

export default function GroupToursTable({
  tours = [],
  label = "POPULAR GROUP TOURS",
  title = "Explore Our Group Tours",
}: Props) {
  // Dated tours in date order, undated tours last.
  const sorted = [...tours].sort((a, b) => {
    if (!a.startDate) return 1;
    if (!b.startDate) return -1;
    return a.startDate.localeCompare(b.startDate);
  });

  return (
    <section className={headingStyles.section}>
      <div className={headingStyles.container}>
        <div className={headingStyles.heading}>
          <span>{label}</span>

          <h2>{title}</h2>

          <div className={headingStyles.decoration}>
            <i />
            <b>◆</b>
            <i />
          </div>
        </div>

        {sorted.length === 0 ? (
          <p className={styles.empty}>
            No group tours are scheduled yet. Please check back soon.
          </p>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Tour Date</th>
                  <th>Duration</th>
                  <th>Destination</th>
                  <th>Main Attraction</th>
                  <th>What Makes It Special</th>
                  <th>Cost</th>
                  <th>Registration Form</th>
                  <th>AD</th>
                  <th>View Details</th>
                </tr>
              </thead>

              <tbody>
                {sorted.map((tour) => {
                  const cost = tour.pricing?.[0];

                  return (
                    <tr key={tour.slug?.current ?? tour._id}>
                      <td>{formatMonth(tour.startDate)}</td>

                      <td className={styles.date}>
                        {formatTourDate(tour.startDate, tour.endDate)}
                      </td>

                      <td>{formatNightsDays(tour.durationInDays)}</td>

                      <td className={styles.strong}>{tour.title}</td>

                      <td>
                        {tour.highlights?.length
                          ? tour.highlights.join(", ")
                          : "—"}
                      </td>

                      <td>{tour.overview || "—"}</td>

                      <td className={styles.strong}>{formatCost(cost)}</td>

                      <td>
                        {tour.registrationLink ? (
                          <a
                            href={tour.registrationLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.link}
                          >
                            Register Now
                          </a>
                        ) : (
                          "—"
                        )}
                      </td>

                      <td>
                        {tour.coverImage ? (
                          <a
                            href={tour.coverImage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.link}
                          >
                            View Image
                          </a>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td>
                        <a
                          href={`/tours/${tour.slug?.current}`}
                          className={styles.detailsButton}
                        >
                          View Details
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
