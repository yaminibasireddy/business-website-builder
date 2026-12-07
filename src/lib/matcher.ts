import { properties, type PropertyCategory, type PropertyListing } from "./properties";

export type SharingChoice = "Private" | "Twin" | "Triple" | "Quad";
export type MatchPreferences = {
  category: PropertyCategory;
  sharing: SharingChoice;
  food: "veg" | "both";
};

const roomLabels: Record<SharingChoice, readonly string[]> = {
  Private: ["Private room"],
  Twin: ["2-sharing", "Twin sharing"],
  Triple: ["3-sharing", "Triple sharing"],
  Quad: ["4-sharing", "Quad sharing"],
};

export function matchingRoom(
  property: PropertyListing,
  sharing: SharingChoice,
): string | undefined {
  return property.sharingOptions.find((room) => roomLabels[sharing].includes(room));
}

export function findBestMatch(
  preferences: MatchPreferences,
): { property: PropertyListing; foodConfirmed: boolean; room: string } | undefined {
  const candidates = properties.filter(
    (property) =>
      property.category === preferences.category &&
      matchingRoom(property, preferences.sharing) &&
      (!property.foodPreference || property.foodPreference === preferences.food),
  );
  const property =
    candidates.find((item) => item.foodPreference === preferences.food) ?? candidates[0];
  if (!property) return undefined;
  const room = matchingRoom(property, preferences.sharing);
  if (!room) return undefined;
  return { property, foodConfirmed: property.foodPreference === preferences.food, room };
}
