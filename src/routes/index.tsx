import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Check,
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  ShieldCheck,
  Utensils,
  WashingMachine,
  Wifi,
  X,
  Droplets,
  Tv,
  LockKeyhole,
  Instagram,
} from "lucide-react";
import roomImage from "@/assets/lotus-room-illustration.png.asset.json";
import exteriorImage from "@/assets/lotus-exterior.png.asset.json";
import streetImage from "@/assets/lotus-neighborhood.png.asset.json";
import { createEnquiryUrl } from "@/lib/enquiry";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Lotus Grand Women's PG | Your home in Thoraipakkam" },
      {
        name: "description",
        content:
          "Find a welcoming women's PG in Thoraipakkam, Chennai. Explore AC and non-AC shared rooms, food, Wi-Fi and everyday comforts. Call or enquire about your stay.",
      },
      { property: "og:title", content: "Lotus Grand Women's PG | A place to feel at home" },
      {
        property: "og:description",
        content: "Shared rooms and everyday comforts for women in Thoraipakkam, Chennai.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const amenities = [
  { icon: Utensils, title: "Homely food", description: "Everyday meals, a little closer to home." },
  {
    icon: Wifi,
    title: "Wi-Fi connectivity",
    description: "Stay connected to work and loved ones.",
  },
  { icon: ShieldCheck, title: "CCTV & security", description: "Comfort with peace of mind." },
  {
    icon: WashingMachine,
    title: "Washing machine",
    description: "Make laundry days a little easier.",
  },
  { icon: Droplets, title: "Hot water", description: "A refreshing start to your day." },
  {
    icon: BedDouble,
    title: "Attached bathrooms",
    description: "Everyday convenience, close at hand.",
  },
  {
    icon: LockKeyhole,
    title: "Wardrobes & lockers",
    description: "A place for your personal belongings.",
  },
  { icon: Tv, title: "Television", description: "Unwind after a busy day." },
];
const questions = [
  {
    title: "What room options are available?",
    answer:
      "Our listings include 2, 3, 4 and 5-sharing rooms, with AC and non-AC options. Contact management to confirm the options available for your move-in date.",
  },
  {
    title: "How much is the monthly rent?",
    answer:
      "Indicative listed rents range from ₹6,500 to ₹10,000 per month, depending on sharing and AC or non-AC preferences. These are not confirmed current prices. Please enquire for the exact rent, deposit and any additional charges.",
  },
  {
    title: "Can I visit before deciding?",
    answer:
      "Yes—contact management to arrange a visit and see the available rooms. Please confirm visit timings directly before travelling to the property.",
  },
  {
    title: "How do I book a room?",
    answer:
      "Use Request a booking to share your room preference and move-in date on WhatsApp. Management will confirm availability, rent and payment terms. Sending an enquiry does not reserve a room, and this website does not collect payments yet.",
  },
  {
    title: "Are there deposits or additional charges?",
    answer:
      "A security deposit, AC electricity charges and a notice period may apply. Ask management for the current amounts and written terms before confirming or making any payment.",
  },
];
const navigation = [
  { label: "About us", href: "#about" },
  { label: "Our rooms", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Location", href: "#location" },
];

function Index() {
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [sharing, setSharing] = useState("2-sharing");
  const [comfort, setComfort] = useState("AC");
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [gallery, setGallery] = useState<"exterior" | "street" | null>(null);
  useEffect(() => setReady(true), []);
  const openBooking = (room = "2-sharing") => {
    setSharing(room);
    setBookingOpen(true);
  };
  return (
    <>
      <header className="site-container">
        <div className="site-header">
          <a href="#home" className="wordmark" aria-label="Lotus Grand Women's PG home">
            Lotus Grand<span>Women's PG · Chennai</span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <a className="btn btn-primary" href="tel:+919962310770">
              <Phone size={14} /> Call us
            </a>
          </nav>
          <button
            className="mobile-menu-button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href="tel:+919962310770">Call us</a>
          </nav>
        )}
      </header>
      <main>
        <section className="hero" id="home">
          <div className="site-container hero-grid">
            <div>
              <span className="eyebrow">
                <MapPin size={13} /> Thoraipakkam, Chennai
              </span>
              <h1>
                A new city.
                <br />A new chapter.
                <br />
                <em>A place to call home.</em>
              </h1>
              <p className="hero-copy">
                Welcome to Lotus Grand Women's PG. Comfortable living, homely food, and a welcoming
                space to make your own—right here in Thoraipakkam.
              </p>
              <div className="hero-actions">
                <button className="btn btn-primary" onClick={() => openBooking()}>
                  Find your room <ArrowRight size={16} />
                </button>
                <a href="tel:+919962310770" className="btn btn-outline">
                  <Phone size={14} /> Talk to us
                </a>
              </div>
              <div className="hero-meta">
                <span>
                  <ShieldCheck size={14} /> Exclusively for women
                </span>
                <span>
                  <BedDouble size={14} /> AC & non-AC rooms
                </span>
              </div>
            </div>
            <div className="hero-image-wrap">
              <img
                className="hero-image"
                src={roomImage.url}
                width={1448}
                height={1086}
                fetchPriority="high"
                alt="Illustration of a sunlit shared bedroom with lavender bedding"
              />
              <div className="floating-card">
                <span className="icon-box">
                  <Heart size={21} />
                </span>
                <div>
                  <strong>More than just a room.</strong>
                  <p>A little comfort. A sense of belonging.</p>
                </div>
              </div>
              <p className="photo-note">Illustrative room image · Visit to see our actual rooms</p>
            </div>
          </div>
        </section>
        <div className="site-container trust-strip">
          <div className="trust-item">
            <ShieldCheck /> Women's-only living
          </div>
          <div className="trust-item">
            <Utensils /> Homely meals
          </div>
          <div className="trust-item">
            <Wifi /> Wi-Fi connectivity
          </div>
          <div className="trust-item">
            <MapPin /> Convenient OMR location
          </div>
        </div>
        <section className="site-container section about-grid" id="about">
          <div className="about-panel">
            <Quote className="quote-icon" size={30} />
            <p>
              Room to settle in.
              <br />
              Space to be yourself.
              <br />A home for your next chapter.
            </p>
            <p className="small">Welcome to Lotus Grand</p>
          </div>
          <div>
            <span className="eyebrow">A little about us</span>
            <h2 className="section-title">
              Your everyday life,
              <br />
              made a little easier.
            </h2>
            <p className="section-desc">
              Moving for work or studies? Find your footing at Lotus Grand Women's PG—a welcoming
              stay in the quiet neighborhood of NIK Avenue, Thoraipakkam.
            </p>
            <p className="section-desc">
              With shared rooms, everyday amenities, and access to shops and work areas along OMR,
              you can spend less time figuring things out and more time on what matters to you.
            </p>
            <div className="about-points">
              <span>
                <Check /> Comfortable living
              </span>
              <span>
                <Check /> Connected location
              </span>
              <span>
                <Check /> Homely atmosphere
              </span>
            </div>
          </div>
        </section>
        <section className="rooms-section section" id="rooms">
          <div className="site-container">
            <div className="section-heading">
              <span className="eyebrow">A space that fits you</span>
              <h2 className="section-title">Find your kind of room.</h2>
              <p className="section-desc">
                A little more privacy or a little more company. Choose what feels right.
              </p>
            </div>
            <div className="rooms-grid">
              {[2, 3, 4, 5].map((count) => (
                <article className="room-card" key={count}>
                  <span className="icon-box">
                    <BedDouble size={23} />
                  </span>
                  <h3>{count}-sharing room</h3>
                  <p>
                    {count === 2
                      ? "A little more personal space."
                      : count === 3
                        ? "Comfort and company, balanced."
                        : count === 4
                          ? "Shared living, easy connections."
                          : "A budget-friendly way to settle in."}
                  </p>
                  <span className="room-badge">AC & non-AC options</span>
                  <button
                    className="btn btn-outline"
                    onClick={() => openBooking(`${count}-sharing`)}
                  >
                    Enquire about room <ArrowUpRight size={14} />
                  </button>
                </article>
              ))}
            </div>
            <p className="price-note">
              Indicative monthly rent <strong>₹6,500–₹10,000</strong> · Current prices and
              availability confirmed by management.
            </p>
          </div>
        </section>
        <section className="section site-container" id="amenities">
          <div className="section-heading">
            <span className="eyebrow">The everyday essentials</span>
            <h2 className="section-title">Less to worry about. More to enjoy.</h2>
            <p className="section-desc">Thoughtful comforts that help you feel at home.</p>
          </div>
          <div className="amenities-grid">
            {amenities.map(({ icon: Icon, title, description }) => (
              <div className="amenity" key={title}>
                <span className="icon-box">
                  <Icon size={20} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="price-note">
            Amenities listed in the supplied property details. Confirm room-specific facilities when
            you enquire.
          </p>
        </section>
        <section className="location-section section" id="location">
          <div className="site-container location-grid">
            <div>
              <span className="eyebrow">A well-connected neighborhood</span>
              <h2 className="section-title">
                Close to your day.
                <br />
                Away from the rush.
              </h2>
              <p className="section-desc">
                Make yourself at home on NIK Avenue, with shops, supermarkets, and the work areas
                along OMR within the surrounding neighborhood.
              </p>
              <div className="address">
                <MapPin size={19} />
                <p>
                  No 3/452H, Shree Homes, NIK Avenue,
                  <br />
                  opposite AKDR Gulf Village, Thoraipakkam,
                  <br />
                  Chennai, Tamil Nadu 600097
                </p>
              </div>
              <a
                className="btn btn-outline"
                href="https://www.google.com/maps/search/?api=1&query=Lotus+Grand+Womens+PG+NIK+Avenue+Thoraipakkam+Chennai"
                target="_blank"
                rel="noreferrer"
              >
                Get directions <ArrowUpRight size={15} />
              </a>
            </div>
            <div>
              <div className="property-photos">
                <button
                  onClick={() => setGallery("exterior")}
                  aria-label="View property exterior photo"
                >
                  <img
                    src={exteriorImage.url}
                    alt="Uploaded exterior photo of Lotus Grand Women's PG"
                    width={141}
                    height={101}
                    loading="lazy"
                  />
                  <span>
                    Our property <ArrowUpRight className="inline" size={12} />
                  </span>
                </button>
                <button onClick={() => setGallery("street")} aria-label="View neighborhood photo">
                  <img
                    src={streetImage.url}
                    alt="Uploaded photo of the property's street and neighborhood"
                    width={243}
                    height={183}
                    loading="lazy"
                  />
                  <span>
                    Around the neighborhood <ArrowUpRight className="inline" size={12} />
                  </span>
                </button>
              </div>
              <p className="photo-note">Actual property photos supplied by management</p>
            </div>
          </div>
        </section>
        <section className="section site-container">
          <div className="section-heading">
            <span className="eyebrow">Good to know</span>
            <h2 className="section-title">A few questions, answered.</h2>
          </div>
          <div className="faq-wrap">
            {questions.map((q) => (
              <details key={q.title}>
                <summary>
                  {q.title}
                  <ChevronDown size={17} />
                </summary>
                <p>{q.answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="site-container cta-section">
          <div>
            <span className="eyebrow">Let's find your new home</span>
            <h2 className="mt-3">Your next chapter starts here.</h2>
            <p>Have a question? Want to visit? We'd love to hear from you.</p>
          </div>
          <button className="btn btn-primary" onClick={() => openBooking()}>
            Request a booking <ArrowRight size={16} />
          </button>
        </section>
      </main>
      <footer className="site-footer">
        <div className="site-container">
          <div className="footer-top">
            <div>
              <a className="wordmark" href="#home">
                Lotus Grand<span>Women's PG · Chennai</span>
              </a>
              <p className="section-desc">A place to settle in. A place to belong.</p>
            </div>
            <div className="footer-links">
              <a href="tel:+919962310770" className="flex items-center gap-2">
                <Phone size={14} /> +91 99623 10770
              </a>
              <a
                href={createEnquiryUrl({ sharing: "", comfort: "", date: "", name: "" })}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2"
              >
                <MessageCircle size={15} /> WhatsApp
              </a>
              <a
                href="https://www.instagram.com/womenspg_174/"
                target="_blank"
                rel="noreferrer"
                aria-label="Visit our Instagram"
              >
                <Instagram size={17} />
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Lotus Grand Women's PG. All rights reserved.</span>
            <span>Thoraipakkam, Chennai · Please call to confirm visit timings.</span>
          </div>
        </div>
      </footer>
      <Dialog.Root open={bookingOpen} onOpenChange={setBookingOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="modal-overlay" />
          <Dialog.Content className="modal-content">
            <Dialog.Close className="modal-close" aria-label="Close booking enquiry">
              <X size={20} />
            </Dialog.Close>
            <span className="icon-box">
              <MessageCircle size={23} />
            </span>
            <Dialog.Title>Let's find your room.</Dialog.Title>
            <Dialog.Description>
              Share your preferences with management on WhatsApp. Availability, final rent and
              payment terms will be confirmed before you book.
            </Dialog.Description>
            <div className="booking-fields">
              <label>
                Your name
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  autoComplete="name"
                />
              </label>
              <div className="booking-row">
                <label>
                  Room preference
                  <select value={sharing} onChange={(e) => setSharing(e.target.value)}>
                    {[2, 3, 4, 5].map((n) => (
                      <option key={n}>{n}-sharing</option>
                    ))}
                  </select>
                </label>
                <label>
                  Room type
                  <select value={comfort} onChange={(e) => setComfort(e.target.value)}>
                    <option>AC</option>
                    <option>Non-AC</option>
                  </select>
                </label>
              </div>
              <label>
                Preferred move-in date
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </label>
            </div>
            <a
              href={createEnquiryUrl({ sharing, comfort, date, name })}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary modal-call"
            >
              <MessageCircle size={17} /> Send booking enquiry
            </a>
            <a className="booking-phone" href="tel:+919962310770">
              <Phone size={14} /> Prefer a call? +91 99623 10770
            </a>
            <p className="booking-disclaimer">
              No payment is collected here. An enquiry is not a confirmed reservation.
            </p>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <Dialog.Root
        open={gallery !== null}
        onOpenChange={(open) => {
          if (!open) setGallery(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="modal-overlay" />
          <Dialog.Content className="modal-content gallery-content">
            <Dialog.Close className="modal-close" aria-label="Close photo">
              <X size={20} />
            </Dialog.Close>
            <Dialog.Title>
              {gallery === "exterior" ? "Our property" : "Our neighborhood"}
            </Dialog.Title>
            <Dialog.Description>
              Original property photo from the supplied details.
            </Dialog.Description>
            <img
              src={gallery === "exterior" ? exteriorImage.url : streetImage.url}
              alt={gallery === "exterior" ? "Property exterior" : "Property neighborhood"}
            />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      {ready && (
        <span className="sr-only" data-testid="website-ready">
          Website ready
        </span>
      )}
    </>
  );
}
