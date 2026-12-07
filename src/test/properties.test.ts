import { describe, expect, it } from "vitest";
import { defaultProperty, findProperty, properties } from "@/lib/properties";

function requireProperty(id: string) {
  const property = findProperty(id);
  if (!property) throw new Error(`Property listing "${id}" is missing`);
  return property;
}

describe("Property listings", () => {
  it("lists both properties, one per category, with Thoraipakkam first", () => {
    expect(properties.map((property) => property.id)).toEqual(["thoraipakkam", "sholinganallur"]);
    expect(properties.map((property) => property.category)).toEqual(["womens", "boys"]);
  });

  it("shows the Sholinganallur charges and terms exactly as supplied", () => {
    const property = requireProperty("sholinganallur");

    expect(property.charges).toEqual([
      { label: "Security deposit", value: "₹3,500" },
      { label: "Maintenance", value: "₹0" },
      { label: "Electricity charges", value: "₹10 / unit" },
      { label: "Notice period", value: "1 month" },
    ]);
    expect(property.startingRent).toBe("₹6,000");
  });

  it("describes the Sholinganallur occupancy, room type and food as supplied", () => {
    const property = requireProperty("sholinganallur");

    expect(property.name).toBe("Lotus PG / Hostels – Sholinganallur");
    expect(property.shortName).toBe("Lotus PG – Sholinganallur");
    expect(property.location).toBe("Village High Road, Sholinganallur, Chennai");
    expect(property.occupancy).toContain("Triple sharing");
    expect(property.occupancy).toContain("15 total beds");
    expect(property.occupancy).toContain("2010");
    expect(property.roomType).toBe("Non-AC rooms");
    expect(property.food).toContain("Both veg & non-veg available");
    expect(property.badge).toContain("Working Professionals");
  });

  it("offers only the Sholinganallur common amenities and sharing options", () => {
    const property = requireProperty("sholinganallur");

    expect(property.amenities).toEqual([
      "TV",
      "Washing machine (automatic & semi-automatic)",
      "Refrigerator",
    ]);
    expect(property.sharingOptions).toEqual(["Triple sharing"]);
    expect(property.comfortOptions).toEqual(["Non-AC"]);
  });

  it("reveals the same business number for the Sholinganallur enquiry", () => {
    const property = requireProperty("sholinganallur");

    expect(property.phoneDisplay).toBe("+91 99623 10770");
    expect(property.phoneHref).toBe("tel:+919962310770");
    expect(property.enquiryPhone).toBe("919962310770");
  });

  it("keeps unconfirmed Thoraipakkam amounts out of the charges grid", () => {
    expect(defaultProperty.id).toBe("thoraipakkam");
    expect(defaultProperty.charges).toEqual([]);
    expect(defaultProperty.termsNote).toContain("Management confirms the current amounts");
  });
});
