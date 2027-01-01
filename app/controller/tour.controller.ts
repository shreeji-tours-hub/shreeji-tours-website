import { client } from "@/lib/sanity";

export const getTours = async (
  packageName: string,
  params = {} as { destination?: string; duration?: string; tourType?: string },
) => {
  const newParams = { ...params } as any;

  const filters = [`_type == "tourPackage"`, `tour->name == $packageName`];

  if (params.destination && params.destination !== "Any Destination") {
    filters.push(`location match $destination`);
    newParams.destination = `*${params.destination}*`;
  }

  if (params.tourType && params.tourType !== "Any Type") {
    filters.push(`$tourType in tags`);
    newParams.tourType = params.tourType;
  }

  if (params.duration && params.duration !== "Any Duration") {
    // Extract the lower and upper bounds from the string "1 - 3 Days"
    const durationRegex = /(\d+) - (\d+) Days/;
    const durationMatch = durationRegex.exec(params.duration);

    if (!durationMatch) {
      throw new Error("Invalid duration format");
    }

    const lowerBound = parseInt(durationMatch[1]);
    const upperBound = parseInt(durationMatch[2]);

    if (isNaN(lowerBound) || isNaN(upperBound)) {
      throw new Error("Invalid duration format");
    }

    if (lowerBound > upperBound) {
      throw new Error("Invalid duration format");
    }

    filters.push(`durationInDays >= $lowerBound`);
    filters.push(`durationInDays <= $upperBound`);

    newParams.lowerBound = lowerBound;
    newParams.upperBound = upperBound;
  }

  const tours = await client.fetch(
    `*[${filters.join(" && ")}]{
      ...,
      "coverImage": coverImage.asset->url,
    }`,
    {
      packageName,
      ...newParams,
    },
  );

  return tours;
};

export const getTour = async (slug: string) => {
  const tour = await client.fetch(
    `*[_type == "tourPackage" && slug.current == $slug][0]{
    ...,
    "coverImage": coverImage.asset->url,
    "galleryImages": gallery[]{
      "url": asset->url,
      "alt": alt,
    },
    tour->{...}
  }`,
    {
      slug,
    },
  );

  return tour;
};

export type GroupTourPromo = {
  title: string;
  slug: string;
  startDate?: string;
};

/* Group tours that have not started yet, soonest first, for the site-wide strip.
   Cached for five minutes. Returns none on failure, so it can never break a page. */
export const getUpcomingGroupTours = async (): Promise<GroupTourPromo[]> => {
  try {
    const tours = await client.fetch<GroupTourPromo[]>(
      `*[_type == "tourPackage" && tour->name == "Group Tours" && defined(slug.current)]
        | order(coalesce(startDate, "9999") asc){
          title,
          "slug": slug.current,
          startDate,
        }`,
      {},
      { next: { revalidate: 300 } },
    );

    // Today's date in India, as "YYYY-MM-DD".
    const today = new Date().toLocaleDateString("en-CA", {
      timeZone: "Asia/Kolkata",
    });

    return tours.filter((tour) => !tour.startDate || tour.startDate >= today);
  } catch (error) {
    console.error("Could not load group tours for the strip:", error);
    return [];
  }
};
