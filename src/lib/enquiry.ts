export const DEFAULT_ENQUIRY_PROPERTY = "Lotus Grand Women's PG – Thoraipakkam";
export const DEFAULT_ENQUIRY_PHONE = "919962310770";

export function qualifiesForFriendOffer(sharing: string): boolean {
  return ["2-sharing", "3-sharing", "Twin sharing", "Triple sharing"].includes(sharing);
}

type EnquiryPreferences = {
  name: string;
  sharing: string;
  comfort: string;
  date: string;
  /** Property the visitor is enquiring about; defaults to the Thoraipakkam PG. */
  property?: string;
  /** WhatsApp number in wa.me form; defaults to the business number. */
  phone?: string;
  withFriend?: boolean;
};

export function createEnquiryUrl({
  name,
  sharing,
  comfort,
  date,
  property = DEFAULT_ENQUIRY_PROPERTY,
  phone = DEFAULT_ENQUIRY_PHONE,
  withFriend = false,
}: EnquiryPreferences): string {
  const lines = [`Hello ${property}! I'd like to enquire about a room.`];
  if (name.trim()) lines.push(`Name: ${name.trim()}`);
  if (sharing) lines.push(`Sharing preference: ${sharing}`);
  if (comfort) lines.push(`Room type: ${comfort}`);
  if (date) lines.push(`Preferred move-in date: ${date}`);
  if (withFriend && qualifiesForFriendOffer(sharing)) {
    lines.push(
      "Two friends booking together: we'd like the ₹1,000 off Move With a Friend offer. Please confirm the offer in our quote.",
    );
  }
  lines.push("Please confirm availability, current rent, deposit and booking/payment terms.");
  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`;
}
