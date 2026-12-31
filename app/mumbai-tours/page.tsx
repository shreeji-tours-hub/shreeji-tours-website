import type { Metadata } from "next";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import MumbaiToursPage from "@/app/components/mumbai-tours/MumbaiToursPage";

export const metadata: Metadata = {
  title: "Mumbai Tours | Shreeji Tours n Travels",
  description:
    "Mumbai sightseeing packages with Gateway of India, Marine Drive, Elephanta Caves, street food and Bollywood experiences.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <MumbaiToursPage />
      <Footer />
    </>
  );
}
