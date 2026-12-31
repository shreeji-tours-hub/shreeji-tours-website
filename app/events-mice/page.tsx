import type { Metadata } from "next";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import EventsMicePage from "@/app/components/events-mice/EventsMicePage";

export const metadata: Metadata = {
  title: "Events & MICE | Shreeji Tours n Travels",
  description:
    "Weddings, corporate meetings, incentive travel, conferences and exhibitions, planned and managed end to end by Shreeji Events.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <EventsMicePage />
      <Footer />
    </>
  );
}
