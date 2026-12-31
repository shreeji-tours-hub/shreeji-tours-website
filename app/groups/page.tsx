import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import GroupsHero from "../components/groups-page/GroupsHero";
import WhyShreejiTravel from "../components/groups-page/WhyShreejiTravel";
import GroupTourCTA from "../components/group-tours/GroupTourCTA";

import TourHighlights from "../components/home/TourHighlights";
import { SearcPageProps } from "@/lib/types/common.types";
import { getTours } from "../controller/tour.controller";
import TourSearch from "../components/common/tour-search/tour-search";
import GroupToursTable from "../components/common/group-tours-table/group-tours-table";

export default async function GroupsPage({ searchParams }: SearcPageProps) {
  const params = await searchParams;
  const tours = await getTours("Group Tours", params);

  return (
    <main>
      <Navbar />
      <GroupsHero />
      <TourSearch {...params} />
      <WhyShreejiTravel />
      <GroupToursTable
        tours={tours}
        label="POPULAR GROUP TOURS"
        title="Explore Our Group Tours"
      />
      <TourHighlights />
      <GroupTourCTA />
      <Footer />
    </main>
  );
}
