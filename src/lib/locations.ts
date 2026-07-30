import { LOCATIONS, type Location } from "@/types/article";
import { normalizeSlug } from "@/lib/utils";

interface LocationMeta {
  slug: Location;
  label: string;
  description: string;
}

const LOCATION_META: Record<Location, LocationMeta> = {
  "las-vegas": {
    slug: "las-vegas",
    label: "Las Vegas",
    description: "Neighborhood development, local government, and community life across the Las Vegas Valley.",
  },
  reno: {
    slug: "reno",
    label: "Reno",
    description: "Growth, industry, and culture in the Biggest Little City and the Truckee Meadows.",
  },
  "carson-city": {
    slug: "carson-city",
    label: "Carson City",
    description: "State government, policy, and community reporting from Nevada's capital.",
  },
  henderson: {
    slug: "henderson",
    label: "Henderson",
    description: "Local news from one of Nevada's fastest-growing communities.",
  },
  "northern-nevada": {
    slug: "northern-nevada",
    label: "Northern Nevada",
    description: "Coverage of the Sierra foothills, high desert, and communities north of the 39th parallel.",
  },
  "southern-nevada": {
    slug: "southern-nevada",
    label: "Southern Nevada",
    description: "News from the Mojave region, Clark County, and the communities that make up southern Nevada.",
  },
  "rural-nevada": {
    slug: "rural-nevada",
    label: "Rural Nevada",
    description: "Stories from Nevada's rural counties, small towns, and open-desert communities.",
  },
};

export function getAllLocations(): LocationMeta[] {
  return LOCATIONS.map((slug) => LOCATION_META[slug]);
}

export function isLocation(value: unknown): value is Location {
  return typeof value === "string" && (LOCATIONS as readonly string[]).includes(value);
}

export function normalizeLocationSlug(value: unknown): Location | null {
  const normalized = normalizeSlug(value);
  return isLocation(normalized) ? normalized : null;
}

export function getLocationMeta(slug: unknown): LocationMeta | null {
  const location = normalizeLocationSlug(slug);
  return location ? LOCATION_META[location] : null;
}
