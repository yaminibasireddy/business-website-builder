import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BedDouble, Check, Coffee, MapPin, Moon, Plus, Sparkles, Sun, Users, X } from "lucide-react";
import { findBestMatch, type MatchPreferences, type SharingChoice } from "@/lib/matcher";
import type { PropertyCategory } from "@/lib/properties";
import roomImage from "@/assets/lotus-room-illustration.png.asset.json";
import exteriorImage from "@/assets/lotus-exterior.png.asset.json";
import streetImage from "@/assets/lotus-neighborhood.png.asset.json";

type MotionProps = { reducedMotion: boolean };
function entrance(reduced: boolean) {
  return { initial: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 }, transition: { duration: reduced ? 0 : 0.5 } };
}

export function PGMatcher({ reducedMotion, onMatch }: MotionProps & { onMatch: (preferences: MatchPreferences) => void }) {
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<PropertyCategory | null>(null);
  const [sharing, setSharing] = useState<SharingChoice | null>(null);
  const [food, setFood] = useState<"veg" | "both" | null>(null);
  const [message, setMessage] = useState("");
  const complete = category !== null && sharing !== null && food !== null;
  return <motion.section {...entrance(reducedMotion)} className="site-container matcher-panel" aria-label="30-Second PG Matcher">
    <div className="matcher-heading"><span className="icon-box"><Sparkles size={23} /></span><div><span className="eyebrow">Less searching. More settling in.</span><h2>30-Second PG Matcher</h2><p>Three little choices. A place that feels like you.</p></div><span className="matcher-step-count">{step + 1} / 3</span></div>
    <div className="finder-steps" role="group" aria-label="Finder steps">
      {["Your PG", "Your sharing", "Your food"].map((label, index) => <button key={label} onClick={() => setStep(index)} aria-pressed={step === index} className={step === index ? "finder-step is-active" : "finder-step"}><span>{index < step ? <Check size={14} /> : index + 1}</span>{label}<small>{index === 0 ? (category === "womens" ? "Women's" : category === "boys" ? "Men's / Boys" : "Choose a category") : index === 1 ? sharing ?? "Choose your room" : food === "veg" ? "Veg only" : food === "both" ? "Veg & non-veg" : "Choose your meals"}</small></button>)}
    </div>
    <motion.div key={step} initial={{ opacity: reducedMotion ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} className="finder-choice-row">
      <div className="finder-choices" role="group" aria-label={step === 0 ? "PG preference" : step === 1 ? "Sharing preference" : "Food preference"}>
        {step === 0 && ([{ id: "womens", label: "Women's PG" }, { id: "boys", label: "Men's / Boys PG" }] as const).map((item) => <button key={item.id} className="choice-pill" aria-pressed={category === item.id} onClick={() => { setCategory(item.id); setMessage(""); setStep(1); }}><Users size={16} />{item.label}</button>)}
        {step === 1 && (["Private", "Twin", "Triple", "Quad"] as const).map((item) => <button key={item} className="choice-pill" aria-pressed={sharing === item} onClick={() => { setSharing(item); setMessage(""); setStep(2); }}><BedDouble size={16} />{item}</button>)}
        {step === 2 && ([{ id: "veg", label: "Veg Only" }, { id: "both", label: "Veg & Non-Veg" }] as const).map((item) => <button key={item.id} className="choice-pill" aria-pressed={food === item.id} onClick={() => { setFood(item.id); setMessage(""); }}>{item.label}</button>)}
      </div>
      <motion.button whileHover={{ y: reducedMotion ? 0 : -2 }} whileTap={{ scale: reducedMotion ? 1 : 0.98 }} className="btn btn-primary" disabled={!complete} onClick={() => {
        if (!category || !sharing || !food) return;
        const preferences = { category, sharing, food };
        const result = findBestMatch(preferences);
        if (!result) { setMessage("No exact match for those choices yet. Try another sharing or food preference, or contact us for help."); return; }
        setMessage(result.foodConfirmed ? `Your best match: ${result.property.name}. Management will confirm current beds.` : `Room match: ${result.property.name}. Please confirm its food policy with management.`);
        onMatch(preferences);
      }}>Show My Best Match <ArrowRight size={16} /></motion.button>
    </motion.div>
    <p className="finder-result" role="status">{message || "Matches use listed room and food options, not live bed availability."}</p>
  </motion.section>;
}

const hotspots = [
  { label: "Orthopedic Mattress", detail: "Ask management about mattress type and comfort during your room visit; orthopedic mattresses are not yet confirmed.", x: "32%", y: "65%" },
  { label: "Attached Bath", detail: "Attached bathrooms are listed at Thoraipakkam and Lotus Luxury PG. Check your chosen room on a visit.", x: "78%", y: "38%" },
  { label: "High-Speed Wi-Fi", detail: "Wi-Fi is listed at Thoraipakkam and Lotus Luxury PG. Ask about current speeds and coverage in your room.", x: "48%", y: "27%" },
  { label: "AC / Ventilation", detail: "Thoraipakkam offers AC and non-AC options; Lotus Luxury lists AC. Lotus PG / Hostels lists non-AC rooms.", x: "17%", y: "24%" },
];
export const galleryCategories = ["Rooms", "Dining & Kitchen", "Common Areas", "Exterior"] as const;
export function RoomGallery({ reducedMotion, category, onCategory, photos }: MotionProps & { category: string; onCategory: (category: string) => void; photos: { id: string; category: string; caption: string; property_id: string; url: string }[] }) {
  const [pin, setPin] = useState<number | null>(null);
  const active = hotspots.find((_, index) => index === pin);
  const uploaded = photos.filter((photo) => photo.category === category);
  return <motion.section {...entrance(reducedMotion)} className="site-container section experience-gallery" id="gallery">
    <div className="section-heading"><span className="eyebrow">Picture your next chapter</span><h2 className="section-title">Little comforts. A closer look.</h2><p className="section-desc">Explore the room illustration or see our supplied exterior photos.</p></div>
    <div className="experience-pills" role="group" aria-label="Photo categories">{galleryCategories.map((item) => <button className="choice-pill" key={item} aria-pressed={category === item} onClick={() => { setPin(null); onCategory(item); }}>{item}</button>)}</div>
    <motion.div key={category} initial={{ opacity: reducedMotion ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      {uploaded.length > 0 && <div className="uploaded-gallery">{uploaded.map((photo) => <figure key={photo.id}><img src={photo.url} width={800} height={600} loading="lazy" alt={photo.caption} /><figcaption>{photo.caption}<small>{photo.property_id === "thoraipakkam" ? "Lotus Grand Women's PG" : photo.property_id === "sholinganallur" ? "Lotus PG / Hostels" : "Lotus Luxury PG"} · actual owner photo</small></figcaption></figure>)}</div>}
      {category === "Rooms" ? <div className="room-tour-grid"><div className="hotspot-photo"><img src={roomImage.url} width={1448} height={1086} loading="lazy" alt="Illustrative bedroom, not an actual Lotus property room" /><span className="illustration-label">Room illustration · not a property photo</span>{hotspots.map((item, index) => <button key={item.label} className="hotspot-pin" style={{ left: item.x, top: item.y }} aria-label={`Explore ${item.label}`} aria-pressed={pin === index} onMouseEnter={() => setPin(index)} onFocus={() => setPin(index)} onClick={() => setPin(index)}><Plus size={18} /></button>)}</div><div className="tour-detail"><span className="icon-box"><BedDouble size={24} /></span><span className="eyebrow">Tap a pin. Get to know your room.</span><h3>{active?.label ?? "A little more room to feel at home."}</h3><p aria-live="polite">{active?.detail ?? "Hover, focus or tap the four pins to explore comforts and questions to bring to your visit. Pin positions are illustrative, not a room plan."}</p><small>Facilities vary by property. Management confirms your chosen room.</small></div></div>
      : category === "Exterior" ? <div className="gallery-exteriors"><figure><img src={exteriorImage.url} width={141} height={101} loading="lazy" alt="Actual supplied Lotus Grand Women's PG exterior" /><figcaption>Lotus Grand Women's PG · actual exterior photo</figcaption></figure><figure><img src={streetImage.url} width={243} height={183} loading="lazy" alt="Actual supplied street near Lotus Grand Women's PG" /><figcaption>Thoraipakkam neighborhood · actual supplied photo</figcaption></figure></div>
      : uploaded.length === 0 ? <div className="gallery-awaiting"><span className="icon-box">{category === "Dining & Kitchen" ? <Coffee /> : <Users />}</span><h3>{category === "Dining & Kitchen" ? "A taste of home." : "Space to unwind."}</h3><p>Management can add real {category.toLowerCase()} photos here in future. We won’t substitute another property’s pictures.</p><a className="btn btn-outline" href="tel:+919962310770">Arrange a visit <ArrowRight size={15} /></a></div> : null}
    </motion.div>
  </motion.section>;
}

const routine = [
  { label: "Morning Breakfast", time: "A fresh start", icon: Sun, title: "Start the day on a homely note.", description: "Lotus PG / Hostels lists breakfast every day. At Thoraipakkam, ask for the current meal schedule; at Lotus Luxury, confirm meal arrangements or use the listed kitchen." },
  { label: "Easy OMR Commute", time: "Out & about", icon: MapPin, title: "Make room for what matters.", description: "Our branches are in Thoraipakkam and Sholinganallur along the OMR area. Use the neighborhood explorer to check your route and current travel time before choosing a stay." },
  { label: "Evening Homely Dinner", time: "Welcome back", icon: Coffee, title: "Wind down, a little closer to home.", description: "Dinner is listed daily at Lotus PG / Hostels. Meal service and menus vary at the other properties—confirm your food preference and schedule with management." },
  { label: "Safe & Quiet Night", time: "Rest & recharge", icon: Moon, title: "End the day with peace of mind.", description: "Thoraipakkam lists CCTV/security; Lotus Luxury lists CCTV and caretaker management. Ask about overnight access, quiet hours and security arrangements. 24/7 staffing has not been confirmed." },
];
export function LotusDay({ reducedMotion }: MotionProps) {
  const [selected, setSelected] = useState(0);
  const item = routine[selected] ?? routine[0]!;
  return <motion.section {...entrance(reducedMotion)} className="day-section section"><div className="site-container"><div className="section-heading"><span className="eyebrow">Your everyday, reimagined</span><h2 className="section-title">A day in the life at Lotus.</h2><p className="section-desc">A possible daily rhythm. Tap each moment to explore property-specific details.</p></div><div className="day-timeline" role="group" aria-label="Explore a day at Lotus">{routine.map(({ label, icon: Icon, time }, index) => <motion.button key={label} whileHover={{ y: reducedMotion ? 0 : -3 }} className={`day-stop${selected === index ? " is-active" : ""}`} aria-pressed={selected === index} onClick={() => setSelected(index)}><span className="day-icon"><Icon size={24} /></span><small>{time}</small><strong>{label}</strong></motion.button>)}</div><motion.div key={selected} initial={{ opacity: reducedMotion ? 1 : 0 }} animate={{ opacity: 1 }} className="day-description"><h3>{item.title}</h3><p>{item.description}</p></motion.div></div></motion.section>;
}

export const commuteCategories = ["IT Parks", "Colleges", "Bus Stops & Metro", "Hospitals & Cafes"] as const;
const searchTerms: Record<string, string[]> = {
  "IT Parks": ["IT parks"], "Colleges": ["colleges"], "Bus Stops & Metro": ["bus stops", "metro stations"], "Hospitals & Cafes": ["hospitals", "cafes"],
};
export function CommuteExplorer({ reducedMotion, category, onCategory }: MotionProps & { category: string; onCategory: (category: string) => void }) {
  return <motion.div {...entrance(reducedMotion)} className="commute-explorer site-container"><div className="section-heading"><span className="eyebrow">Your neighborhood, at a glance</span><h2 className="section-title">Work. Study. Everything in between.</h2><p className="section-desc">Choose an essential and explore both neighborhoods in Google Maps. Check the exact property pin with management before travelling.</p></div><div className="experience-pills" role="group" aria-label="Neighborhood categories">{commuteCategories.map((item) => <button key={item} className="choice-pill" aria-pressed={category === item} onClick={() => onCategory(item)}>{item}</button>)}</div><div className="commute-branches">{["Thoraipakkam", "Sholinganallur"].map((branch) => <motion.div key={`${branch}-${category}`} initial={{ opacity: reducedMotion ? 1 : 0 }} animate={{ opacity: 1 }} className="commute-branch"><MapPin size={20} /><h3>{branch}</h3><p>{branch === "Thoraipakkam" ? "Lotus Grand Women's PG · NIK Avenue" : "Lotus PG / Hostels & Lotus Luxury PG"}</p>{(searchTerms[category] ?? searchTerms["IT Parks"] ?? []).map((term) => <a key={term} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${term} near ${branch} Chennai`)}`} target="_blank" rel="noreferrer">Explore {term} near {branch} <ArrowRight size={14} /></a>)}<small>Walking / driving times: check current routes in Maps. Verified times are not yet supplied.</small></motion.div>)}</div></motion.div>;
}

export function FriendOffer({ reducedMotion, onEnquire }: MotionProps & { onEnquire: () => void }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return <motion.aside {...entrance(reducedMotion)} className="site-container friend-offer" aria-label="Move With a Friend offer"><span className="friend-icon"><Users size={30} /></span><div><span className="eyebrow">Better together</span><h2>Move with a friend. Feel at home faster.</h2><p>Get <strong>₹1,000 off</strong> when two friends book a Twin or Triple sharing room together.</p><small>Ask management to confirm the offer in your booking quote. Sending an enquiry does not reserve a room.</small></div><motion.button whileHover={{ y: reducedMotion ? 0 : -2 }} whileTap={{ scale: reducedMotion ? 1 : 0.98 }} onClick={onEnquire} className="btn btn-primary">Enquire for two <ArrowRight size={16} /></motion.button><button className="offer-dismiss" aria-label="Dismiss friend offer" onClick={() => setDismissed(true)}><X size={18} /></button></motion.aside>;
}