import { describe, expect, it } from "vitest";
import { findBestMatch } from "@/lib/matcher";
import { createEnquiryUrl, qualifiesForFriendOffer } from "@/lib/enquiry";

describe("PG matcher", () => {
  it("matches men's veg-only twin rooms to Lotus Luxury", () => {
    expect(findBestMatch({ category: "boys", sharing: "Twin", food: "veg" })?.property.id).toBe(
      "luxury-sholinganallur",
    );
  });
  it("matches men's triple rooms with both meal choices to Lotus PG", () => {
    expect(findBestMatch({ category: "boys", sharing: "Triple", food: "both" })?.property.id).toBe(
      "sholinganallur",
    );
  });
  it("does not recommend an unsupported sharing and food combination", () => {
    expect(findBestMatch({ category: "boys", sharing: "Private", food: "both" })).toBeUndefined();
  });
  it("does not recommend a private room in the women's PG", () => {
    expect(findBestMatch({ category: "womens", sharing: "Private", food: "veg" })).toBeUndefined();
  });
  it("matches the confirmed women's veg and non-veg meal policy", () => {
    const match = findBestMatch({ category: "womens", sharing: "Twin", food: "both" });
    expect(match?.property.id).toBe("thoraipakkam");
    expect(match?.foodConfirmed).toBe(true);
    expect(match?.room).toBe("2-sharing");
  });
  it("does not describe the women's PG as a veg-only household", () => {
    expect(findBestMatch({ category: "womens", sharing: "Twin", food: "veg" })).toBeUndefined();
  });
});

describe("Move With a Friend", () => {
  it.each(["2-sharing", "3-sharing", "Twin sharing", "Triple sharing"])(
    "allows two friends in %s",
    (sharing) => {
      expect(qualifiesForFriendOffer(sharing)).toBe(true);
      const url = new URL(
        createEnquiryUrl({ name: "", date: "", comfort: "AC", sharing, withFriend: true }),
      );
      expect(url.searchParams.get("text")).toContain("₹1,000 off");
    },
  );
  it.each(["Private room", "Quad sharing", "4-sharing", "5-sharing"])(
    "does not offer the discount for %s",
    (sharing) => {
      expect(qualifiesForFriendOffer(sharing)).toBe(false);
      const url = new URL(
        createEnquiryUrl({ name: "", date: "", comfort: "", sharing, withFriend: true }),
      );
      expect(url.searchParams.get("text")).not.toContain("₹1,000 off");
    },
  );
  it("does not include an offer for a solo enquiry", () => {
    expect(
      new URL(
        createEnquiryUrl({ name: "", date: "", comfort: "", sharing: "Twin sharing" }),
      ).searchParams.get("text"),
    ).not.toContain("₹1,000 off");
  });
});
