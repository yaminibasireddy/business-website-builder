import { DEFAULT_ENQUIRY_PROPERTY } from "@/lib/enquiry";

export type PropertyCategory = "womens" | "boys";

export type PropertyCharge = { label: string; value: string };

/** A room configuration offered by a property, with its availability note. */
export type PropertyRoomOption = { label: string; note: string };

export type PropertyListing = {
  id: "thoraipakkam" | "sholinganallur" | "luxury-sholinganallur";
  /** Full name shown on the listing card. */
  name: string;
  /** Short name used in the enquiry form and the WhatsApp message. */
  shortName: string;
  category: PropertyCategory;
  categoryLabel: string;
  badge: string;
  location: string;
  /** Starting rent. Omitted when the owner has not given one. */
  startingRent?: string;
  rentNote?: string;
  occupancy: string;
  roomType: string;
  food: string;
  /** Unknown until management confirms the meal policy. */
  foodPreference?: "veg" | "both";
  /** Confirmed charges and terms. Empty when amounts are not confirmed. */
  charges: PropertyCharge[];
  /** Shown instead of the charges grid when amounts still need confirming. */
  termsNote: string;
  amenities: string[];
  /** Heading above the amenity chips. Omitted when the list needs no label. */
  amenitiesLabel?: string;
  phoneDisplay: string;
  phoneHref: string;
  enquiryPhone: string;
  /** Label on the button that reveals the contact number. */
  revealLabel?: string;
  /** Who the property suits. Omitted when not stated. */
  suitableFor?: string[];
  /** Room configurations offered, each with its availability. */
  roomOptions?: PropertyRoomOption[];
  /** Shown under the room options, e.g. a shared bathroom fact. */
  roomOptionsNote?: string;
  /** Services covered by the rent. */
  includedServices?: string[];
  /** House rules shown as badges. */
  houseRules?: string[];
  sharingOptions: string[];
  comfortOptions: string[];
};

const thoraipakkam: PropertyListing = {
  id: "thoraipakkam",
  name: "Lotus Grand Women's PG",
  shortName: DEFAULT_ENQUIRY_PROPERTY,
  category: "womens",
  categoryLabel: "Women's PG",
  badge: "Women's PG · Exclusively for women",
  location: "NIK Avenue, Thoraipakkam, Chennai",
  startingRent: "₹6,500",
  rentNote: "Indicative · ₹6,500–₹10,000 by room",
  occupancy: "2, 3, 4 & 5 sharing",
  roomType: "AC & non-AC rooms",
  food: "Homely veg & non-veg meals cooked in-house — confirm timings with management.",
  foodPreference: "both",
  charges: [],
  termsNote:
    "Security deposit, maintenance and AC electricity charges vary by room. Management confirms the current amounts in writing before you book.",
  amenities: [
    "Wi-Fi",
    "Hot water",
    "Attached bathrooms",
    "Washing machine",
    "TV",
    "Wardrobes & lockers",
    "CCTV & security",
  ],
  phoneDisplay: "+91 99623 10770",
  phoneHref: "tel:+919962310770",
  enquiryPhone: "919962310770",
  sharingOptions: ["2-sharing", "3-sharing", "4-sharing", "5-sharing"],
  comfortOptions: ["AC", "Non-AC"],
};

const sholinganallur: PropertyListing = {
  id: "sholinganallur",
  name: "Lotus PG / Hostels – Sholinganallur",
  shortName: "Lotus PG – Sholinganallur",
  category: "boys",
  categoryLabel: "Men's / Boys PG",
  badge: "Boys / Men's PG · Preferred for Working Professionals",
  location: "Village High Road, Sholinganallur, Chennai",
  startingRent: "₹6,000",
  rentNote: "Starting rent · current rates confirmed by management",
  occupancy: "Triple sharing · 15 total beds · operating since 2010",
  roomType: "Non-AC rooms",
  food: "In-house cooked meals — breakfast, lunch & dinner on weekdays and weekends. Both veg & non-veg available.",
  foodPreference: "both",
  charges: [
    { label: "Security deposit", value: "₹3,500" },
    { label: "Maintenance", value: "₹0" },
    { label: "Electricity charges", value: "₹10 / unit" },
    { label: "Notice period", value: "1 month" },
  ],
  termsNote: "",
  amenities: ["TV", "Washing machine (automatic & semi-automatic)", "Refrigerator"],
  phoneDisplay: "+91 99623 10770",
  phoneHref: "tel:+919962310770",
  enquiryPhone: "919962310770",
  sharingOptions: ["Triple sharing"],
  comfortOptions: ["Non-AC"],
};

const luxurySholinganallur: PropertyListing = {
  id: "luxury-sholinganallur",
  name: "Lotus Luxury PG – Sholinganallur",
  shortName: "Lotus Luxury PG – Sholinganallur",
  category: "boys",
  categoryLabel: "Men's / Boys PG",
  badge: "Boys / Men's PG · Fully Furnished · Gated Community",
  location: "Sholinganallur, Chennai (3-floor property, caretaker managed, 1 covered parking)",
  occupancy: "Private, twin, triple & quad sharing · 2 rooms each",
  roomType: "AC rooms · attached bathrooms",
  food: "Only veg household. Cooking gas included — confirm meal service with management.",
  foodPreference: "veg",
  charges: [],
  termsNote:
    "Rent, security deposit and current availability are confirmed by management before you book.",
  amenitiesLabel: "Key amenities & furnishing",
  amenities: [
    "Air conditioner",
    "Modular kitchen with chimney & dining table",
    "Washing machine",
    "Refrigerator",
    "Water purifier",
    "Geyser",
    "Wardrobe",
    "TV",
    "Power backup",
    "CCTV surveillance",
    "Regular water supply",
  ],
  phoneDisplay: "+91 90940 86085",
  phoneHref: "tel:+919094086085",
  enquiryPhone: "919094086085",
  revealLabel: "View Number",
  suitableFor: ["Working professionals", "Students", "Business individuals"],
  roomOptions: [
    { label: "Private room", note: "2 rooms available" },
    { label: "Twin sharing", note: "2 rooms available" },
    { label: "Triple sharing", note: "2 rooms available" },
    { label: "Quad sharing", note: "2 rooms available" },
  ],
  roomOptionsNote: "All rooms have attached bathrooms.",
  includedServices: [
    "Free Wi-Fi",
    "Housekeeping",
    "Cooking gas",
    "Water charges",
    "Trash removal",
    "DTH",
  ],
  houseRules: ["Only veg", "No smoking", "No alcohol"],
  sharingOptions: ["Private room", "Twin sharing", "Triple sharing", "Quad sharing"],
  comfortOptions: ["AC"],
};

export const properties: readonly PropertyListing[] = [
  thoraipakkam,
  sholinganallur,
  luxurySholinganallur,
];

export const defaultProperty: PropertyListing = thoraipakkam;

export function findProperty(id: string): PropertyListing | undefined {
  return properties.find((property) => property.id === id);
}
