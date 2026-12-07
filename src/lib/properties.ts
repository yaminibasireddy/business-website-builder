import { DEFAULT_ENQUIRY_PROPERTY } from "@/lib/enquiry";

export type PropertyCategory = "womens" | "boys";

export type PropertyCharge = { label: string; value: string };

export type PropertyListing = {
  id: "thoraipakkam" | "sholinganallur";
  /** Full name shown on the listing card. */
  name: string;
  /** Short name used in the enquiry form and the WhatsApp message. */
  shortName: string;
  category: PropertyCategory;
  categoryLabel: string;
  badge: string;
  location: string;
  startingRent: string;
  rentNote: string;
  occupancy: string;
  roomType: string;
  food: string;
  /** Confirmed charges and terms. Empty when amounts are not confirmed. */
  charges: PropertyCharge[];
  /** Shown instead of the charges grid when amounts still need confirming. */
  termsNote: string;
  amenities: string[];
  phoneDisplay: string;
  phoneHref: string;
  enquiryPhone: string;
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
  food: "Homely meals cooked in-house — confirm timings with management.",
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

export const properties: readonly PropertyListing[] = [thoraipakkam, sholinganallur];

export const defaultProperty: PropertyListing = thoraipakkam;

export function findProperty(id: string): PropertyListing | undefined {
  return properties.find((property) => property.id === id);
}
