export type BedAvailability = {
  property_id: string;
  sharing: string;
  beds_left: number | null;
  updated_at: string | null;
};
export function availabilityLabel(row?: BedAvailability): string {
  if (!row || row.beds_left === null || !row.updated_at) return "Check availability";
  if (row.beds_left === 0) return "Currently full · enquire";
  return `${row.beds_left} ${row.beds_left === 1 ? "Bed" : "Beds"} Left${row.beds_left <= 2 ? " • Filling Fast" : ""}`;
}
