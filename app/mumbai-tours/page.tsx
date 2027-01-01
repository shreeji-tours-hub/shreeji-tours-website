import type { Metadata } from "next";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import MumbaiToursPage from "@/app/components/mumbai-tours/MumbaiToursPage";
import { getTours } from "@/app/controller/tour.controller";

export const metadata: Metadata = {
  title: "Mumbai Tours | Shreeji Tours n Travels",
  description:
    "Mumbai sightseeing packages with Gateway of India, Marine Drive, Elephanta Caves, street food and Bollywood experiences.",
};

type SortableTour = { durationInDays: number; code: string };

/* Refresh from Sanity at most once a minute, so new tours appear without a rebuild. */
export const revalidate = 60;

export default async function Page() {
  const tours = await getTours("Mumbai Tours");

  // Day tours first, then longer trips; in tour code order within each.
  tours.sort(
    (a: SortableTour, b: SortableTour) =>
      a.durationInDays - b.durationInDays ||
      a.code.localeCompare(b.code, "en", { numeric: true }),
  );

  return (
    <>
      <Navbar />
      <MumbaiToursPage tours={tours} />
      <Footer />
    </>
  );
}
