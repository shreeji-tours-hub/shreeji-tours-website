import {
  Bus,
  CalendarCheck,
  Headset,
  Hotel,
  HeartHandshake,
  UserCog,
  Utensils,
} from "lucide-react";

import styles from "./WhyShreejiTravel.module.css";

const reasons = [
  { icon: CalendarCheck, label: "Carefully Planned Group Tours" },
  { icon: HeartHandshake, label: "Senior Citizens Special Care" },
  { icon: Bus, label: "Comfortable AC Transport" },
  { icon: Utensils, label: "Pure Vegetarian / Jain Food Options" },
  { icon: UserCog, label: "Experienced Tour Manager" },
  { icon: Hotel, label: "Hotels & Meals Included" },
  { icon: Headset, label: "24×7 Tour Assistance" },
];

export default function WhyShreejiTravel() {
  return (
    <section className={styles.why}>
      <h2>Why Travel With Shreeji Tours n Travels?</h2>

      <div className={styles.reasonRow}>
        {reasons.map(({ icon: Icon, label }) => (
          <div key={label} className={styles.reason}>
            <Icon size={38} strokeWidth={1.6} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
