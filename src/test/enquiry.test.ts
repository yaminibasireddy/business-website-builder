import { describe, expect, it } from "vitest";
import { createEnquiryUrl } from "@/lib/enquiry";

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
  });
});
