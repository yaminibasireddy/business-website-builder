import { describe, expect, it } from "vitest";
import { availabilityLabel } from "@/lib/availability";
describe("Truthful bed status", () => {
  it("never invents counts when no owner update exists", () => {
    expect(availabilityLabel()).toBe("Check availability");
    expect(
      availabilityLabel({
        property_id: "thoraipakkam",
        sharing: "2-sharing",
        beds_left: null,
        updated_at: null,
      }),
    ).toBe("Check availability");
  });
  it("shows low-bed urgency only for a confirmed positive count", () => {
    expect(
      availabilityLabel({
        property_id: "thoraipakkam",
        sharing: "2-sharing",
        beds_left: 2,
        updated_at: "2026-12-07T15:00:00Z",
      }),
    ).toBe("2 Beds Left • Filling Fast");
    expect(
      availabilityLabel({
        property_id: "thoraipakkam",
        sharing: "2-sharing",
        beds_left: 8,
        updated_at: "2026-12-07T15:00:00Z",
      }),
    ).toBe("8 Beds Left");
  });
  it("does not call a full room available", () => {
    expect(
      availabilityLabel({
        property_id: "thoraipakkam",
        sharing: "2-sharing",
        beds_left: 0,
        updated_at: "2026-12-07T15:00:00Z",
      }),
    ).toBe("Currently full · enquire");
  });
});
