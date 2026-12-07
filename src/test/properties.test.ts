import { describe, expect, it } from "vitest";
import { defaultProperty, findProperty, properties } from "@/lib/properties";

function requireProperty(id: string) {
  const property = findProperty(id);
  if (!property) throw new Error(`Property listing "${id}" is missing`);
  return property;
}

describe("Property listings", () => {
  it("lists all three properties with Thoraipakkam first", () => {
    expect(properties.map((property) => property.id)).toEqual([
      "thoraipakkam",
      "sholinganallur",
      "luxury-sholinganallur",
    ]);
    expect(properties.map((property) => property.category)).toEqual(["womens", "boys", "boys"]);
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

  it("files the luxury listing under the men's / boys category with its badge", () => {
    const property = requireProperty("luxury-sholinganallur");

    expect(property.category).toBe("boys");
    expect(property.categoryLabel).toBe("Men's / Boys PG");
    expect(property.name).toBe("Lotus Luxury PG – Sholinganallur");
    expect(property.shortName).toBe("Lotus Luxury PG – Sholinganallur");
    expect(property.badge).toBe("Boys / Men's PG · Fully Furnished · Gated Community");
    expect(property.location).toContain("Sholinganallur, Chennai");
    expect(property.location).toContain("3-floor property");
    expect(property.location).toContain("caretaker managed");
    expect(property.location).toContain("1 covered parking");
  });

  it("lists the luxury room options with the availability supplied", () => {
    const property = requireProperty("luxury-sholinganallur");

    expect(property.roomOptions).toEqual([
      { label: "Private room", note: "2 rooms available" },
      { label: "Twin sharing", note: "2 rooms available" },
      { label: "Triple sharing", note: "2 rooms available" },
      { label: "Quad sharing", note: "2 rooms available" },
    ]);
    expect(property.roomOptionsNote).toBe("All rooms have attached bathrooms.");
    expect(property.sharingOptions).toEqual([
      "Private room",
      "Twin sharing",
      "Triple sharing",
      "Quad sharing",
    ]);
  });

  it("names who the luxury listing suits and the services included in the rent", () => {
    const property = requireProperty("luxury-sholinganallur");

    expect(property.suitableFor).toEqual([
      "Working professionals",
      "Students",
      "Business individuals",
    ]);
    expect(property.includedServices).toEqual([
      "Free Wi-Fi",
      "Housekeeping",
      "Cooking gas",
      "Water charges",
      "Trash removal",
      "DTH",
    ]);
  });

  it("shows the luxury furnishing list and house rules as supplied", () => {
    const property = requireProperty("luxury-sholinganallur");

    expect(property.amenities).toEqual([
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
    ]);
    expect(property.houseRules).toEqual(["Only veg", "No smoking", "No alcohol"]);
  });

  it("keeps the luxury rent unquoted until management confirms it", () => {
    const property = requireProperty("luxury-sholinganallur");

    expect(property.startingRent).toBeUndefined();
    expect(property.charges).toEqual([]);
    expect(property.termsNote).toContain("confirmed by management");
  });

  it("labels the luxury contact reveal as View Number on its own number", () => {
    const property = requireProperty("luxury-sholinganallur");

    expect(property.revealLabel).toBe("View Number");
    expect(property.phoneDisplay).toBe("+91 90940 86085");
    expect(property.phoneHref).toBe("tel:+919094086085");
    expect(property.enquiryPhone).toBe("919094086085");
  });

  it("keeps unconfirmed Thoraipakkam amounts out of the charges grid", () => {
    expect(defaultProperty.id).toBe("thoraipakkam");
    expect(defaultProperty.charges).toEqual([]);
    expect(defaultProperty.termsNote).toContain("Management confirms the current amounts");
  });
});
