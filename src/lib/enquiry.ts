type EnquiryPreferences = { name: string; sharing: string; comfort: string; date: string };

export function createEnquiryUrl({ name, sharing, comfort, date }: EnquiryPreferences): string {
  const lines = ["Hello Lotus Grand Women's PG! I'd like to enquire about a room."];
  if (name.trim()) lines.push(`Name: ${name.trim()}`);
  if (sharing) lines.push(`Sharing preference: ${sharing}`);
  if (comfort) lines.push(`Room type: ${comfort}`);
  if (date) lines.push(`Preferred move-in date: ${date}`);
  lines.push("Please confirm availability, current rent, deposit and booking/payment terms.");
  return `https://wa.me/919962310770?text=${encodeURIComponent(lines.join("\n"))}`;
}
