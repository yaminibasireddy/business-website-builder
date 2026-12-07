import { describe, expect, it } from "vitest";
import { createEnquiryUrl } from "@/lib/enquiry";
import { findProperty } from "@/lib/properties";

describe("Room booking enquiry", () => {
  it("sends room preferences to the supplied business number for confirmation, not a payment", () => {
    const result = new URL(
      createEnquiryUrl({
        name: "Yamini",
        sharing: "3-sharing",
        comfort: "Non-AC",
        date: "2026-12-20",
      }),
    );
    expect(result.pathname).toBe("/919962310770");
    expect(result.searchParams.get("text")).toContain("Name: Yamini");
    expect(result.searchParams.get("text")).toContain("Sharing preference: 3-sharing");
    expect(result.searchParams.get("text")).toContain("Room type: Non-AC");
    expect(result.searchParams.get("text")).toContain("Preferred move-in date: 2026-12-20");
    expect(result.searchParams.get("text")).toContain(
      "Please confirm availability, current rent, deposit and booking/payment terms.",
    );
    expect(result.searchParams.get("text")).toContain(
      "Hello Lotus Grand Women's PG – Thoraipakkam!",
    );
  });

  it("names the Sholinganallur property and sends it to the same business number", () => {
    const property = findProperty("sholinganallur");
    if (!property) throw new Error('Property listing "sholinganallur" is missing');

    const result = new URL(
      createEnquiryUrl({
        name: "Arjun",
        sharing: "Triple sharing",
        comfort: "Non-AC",
        date: "2027-01-05",
        property: property.shortName,
        phone: property.enquiryPhone,
      }),
    );

    expect(result.pathname).toBe("/919962310770");
    expect(result.searchParams.get("text")).toContain("Hello Lotus PG – Sholinganallur!");
    expect(result.searchParams.get("text")).toContain("Name: Arjun");
    expect(result.searchParams.get("text")).toContain("Sharing preference: Triple sharing");
    expect(result.searchParams.get("text")).toContain("Room type: Non-AC");
    expect(result.searchParams.get("text")).toContain("Preferred move-in date: 2027-01-05");
  });

  it("names the luxury property and its room option in the enquiry", () => {
    const property = findProperty("luxury-sholinganallur");
    if (!property) throw new Error('Property listing "luxury-sholinganallur" is missing');

    const result = new URL(
      createEnquiryUrl({
        name: "Karthik",
        sharing: "Twin sharing",
        comfort: "AC",
        date: "2027-02-01",
        property: property.shortName,
        phone: property.enquiryPhone,
      }),
    );

    expect(result.pathname).toBe("/919962310770");
    expect(result.searchParams.get("text")).toContain("Hello Lotus Luxury PG – Sholinganallur!");
    expect(result.searchParams.get("text")).toContain("Sharing preference: Twin sharing");
    expect(result.searchParams.get("text")).toContain("Room type: AC");
  });
});
