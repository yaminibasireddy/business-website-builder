import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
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
  Users,
} from "lucide-react";
import roomImage from "@/assets/lotus-room-illustration.png.asset.json";
import exteriorImage from "@/assets/lotus-exterior.png.asset.json";
import streetImage from "@/assets/lotus-neighborhood.png.asset.json";
import { createEnquiryUrl, qualifiesForFriendOffer } from "@/lib/enquiry";
import { defaultProperty, findProperty, properties, type PropertyListing } from "@/lib/properties";
import { findBestMatch, type MatchPreferences } from "@/lib/matcher";
import { availabilityLabel, type BedAvailability } from "@/lib/availability";
import { lotusQueryOptions, useLotusUpdates } from "@/lib/lotus-query";
import {
  PGMatcher,
  RoomGallery,
  LotusDay,
  CommuteExplorer,
  FriendOffer,
  galleryCategories,
  commuteCategories,
} from "@/components/LotusExperiences";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => ({
    filter: typeof search["filter"] === "string" ? search["filter"] : "all",
    gallery: typeof search["gallery"] === "string" ? search["gallery"] : "Rooms",
    commute: typeof search["commute"] === "string" ? search["commute"] : "IT Parks",
    match: typeof search["match"] === "string" ? search["match"] : "",
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(lotusQueryOptions()),
  component: Index,
  errorComponent: ({ reset }) => (
    <div className="site-container section">
      <h1 className="section-title">We couldn’t load the latest property details.</h1>
      <button className="btn btn-primary" onClick={reset}>
        Try again
      </button>
      <a className="btn btn-outline" href="tel:+919962310770">
        Call management
      </a>
    </div>
  ),
  notFoundComponent: () => <p>Property page not found.</p>,
  head: () => ({
    meta: [
      { title: "Lotus PGs in Chennai | Women's PG & Boys' PG" },
      {
        name: "description",
        content:
          "Find your fit across three Lotus PGs in Chennai with a room matcher, availability updates, property photos and owner enquiries.",
      },
      { property: "og:title", content: "Lotus PGs in Chennai | A place to feel at home" },
      {
        property: "og:description",
        content:
          "Women's PG in Thoraipakkam and a boys' / men's PG in Sholinganallur—shared rooms, homely food and everyday comforts.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: roomImage.url },
      { name: "twitter:image", content: roomImage.url },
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
const propertyFilters = [
  { id: "all", label: "All PGs" },
  { id: "womens", label: "Women's PG" },
  { id: "boys", label: "Men's / Boys PG" },
] as const;
type PropertyFilter = (typeof propertyFilters)[number]["id"];

const navigation = [
  { label: "About us", href: "#about" },
  { label: "Our PGs", href: "#properties" },
  { label: "Our rooms", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Location", href: "#location" },
];

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const propertyFilter: PropertyFilter =
    search.filter === "womens" || search.filter === "boys" ? search.filter : "all";
  const setPropertyFilter = (filter: PropertyFilter) => {
    void navigate({ search: (previous) => ({ ...previous, filter }), resetScroll: false });
  };
  const photoCategory = galleryCategories.find((item) => item === search.gallery) ?? "Rooms";
  const commuteCategory = commuteCategories.find((item) => item === search.commute) ?? "IT Parks";
  const { data: liveData } = useSuspenseQuery(lotusQueryOptions());
  useLotusUpdates();
  const [bestMatch, setBestMatch] = useState<ReturnType<typeof findBestMatch>>();
  const [scrollMatch, setScrollMatch] = useState(0);
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<PropertyListing>(defaultProperty);
  const [sharing, setSharing] = useState(defaultProperty.sharingOptions[0] ?? "");
  const [comfort, setComfort] = useState(defaultProperty.comfortOptions[0] ?? "");
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [withFriend, setWithFriend] = useState(false);
  const [gallery, setGallery] = useState<"exterior" | "street" | null>(null);
  const prefersReducedMotion = useReducedMotion();
  // Match server markup on the first client render; CSS suppresses motion immediately.
  const reducedMotion = ready && prefersReducedMotion === true;
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!scrollMatch || propertyFilter !== "all" || !bestMatch) return;
    document
      .getElementById(`property-${bestMatch.property.id}`)
      ?.scrollIntoView({ behavior: prefersReducedMotion ? "instant" : "smooth", block: "start" });
  }, [scrollMatch, propertyFilter, bestMatch, prefersReducedMotion]);
  const showMatch = (preferences: MatchPreferences) => {
    setBestMatch(findBestMatch(preferences));
    setPropertyFilter("all");
    setScrollMatch((value) => value + 1);
  };
  useEffect(() => {
    setReady(true);
    const updateScroll = () => setScrolled(window.scrollY > 20);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);
  const fadeUp: Variants = {
    hidden: { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0 : 0.5,
        ease: "easeOut",
        staggerChildren: reducedMotion ? 0 : 0.1,
      },
    },
  };
  const stagger: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.1 } },
  };
  const reveal = {
    initial: "hidden",
    whileInView: "visible",
    viewport: { once: true, amount: 0.2 },
    variants: fadeUp,
  };
  const buttonMotion = {
    whileHover: { y: reducedMotion ? 0 : -2 },
    whileTap: { scale: reducedMotion ? 1 : 0.98 },
    transition: { duration: 0.2, ease: "easeOut" as const },
  };
  const cardMotion = {
    whileHover: { y: reducedMotion ? 0 : -5 },
    transition: { duration: 0.25, ease: "easeOut" as const },
  };
  const openBooking = (id: PropertyListing["id"] = "thoraipakkam", room?: string) => {
    const property = findProperty(id);
    if (!property) return;
    setSelectedProperty(property);
    setSharing(room ?? property.sharingOptions[0] ?? "");
    setComfort(property.comfortOptions[0] ?? "");
    setWithFriend(false);
    setBookingOpen(true);
  };
  const selectProperty = (id: string) => {
    const property = findProperty(id);
    if (!property) return;
    setSelectedProperty(property);
    setSharing(property.sharingOptions[0] ?? "");
    setComfort(property.comfortOptions[0] ?? "");
  };
  const visibleProperties =
    propertyFilter === "all"
      ? properties
      : properties.filter((property) => property.category === propertyFilter);
  return (
    <>
      <header
        className={`site-navigation${scrolled ? " is-scrolled" : ""}`}
        data-testid="site-navigation"
      >
        <div className="site-container">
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
              <motion.a {...buttonMotion} className="btn btn-primary" href="tel:+919962310770">
                <Phone size={14} /> Call us
              </motion.a>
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
        </div>
      </header>
      <main>
        <section className="hero" id="home">
          <div className="site-container hero-grid">
            <motion.div variants={stagger} initial="hidden" animate="visible">
              <motion.span variants={fadeUp} className="eyebrow">
                <MapPin size={13} /> Thoraipakkam, Chennai
              </motion.span>
              <h1>
                <motion.span className="headline-line" variants={fadeUp}>
                  A new city.
                </motion.span>{" "}
                <motion.span className="headline-line" variants={fadeUp}>
                  A new chapter.
                </motion.span>{" "}
                <motion.em className="headline-line" variants={fadeUp}>
                  A place to call home.
                </motion.em>
              </h1>
              <motion.p variants={fadeUp} className="hero-copy">
                Welcome to Lotus Grand Women's PG. Comfortable living, homely food, and a welcoming
                space to make your own—right here in Thoraipakkam.
              </motion.p>
              <motion.div variants={fadeUp} className="hero-actions">
                <motion.button
                  {...buttonMotion}
                  className="btn btn-primary"
                  onClick={() => openBooking()}
                >
                  Find your room <ArrowRight size={16} />
                </motion.button>
                <motion.a {...buttonMotion} href="tel:+919962310770" className="btn btn-outline">
                  <Phone size={14} /> Talk to us
                </motion.a>
              </motion.div>
              <motion.div variants={fadeUp} className="hero-meta">
                <span>
                  <ShieldCheck size={14} /> Exclusively for women
                </span>
                <span>
                  <BedDouble size={14} /> AC & non-AC rooms
                </span>
              </motion.div>
            </motion.div>
            <div className="hero-image-wrap">
              <motion.img
                initial={{ scale: reducedMotion ? 1 : 0.96, opacity: reducedMotion ? 1 : 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="hero-image"
                src={roomImage.url}
                width={1448}
                height={1086}
                fetchPriority="high"
                alt="Illustration of a sunlit shared bedroom with lavender bedding"
              />
              <motion.div
                animate={{ y: ready && !reducedMotion ? [-4, 4, -4] : 0 }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="floating-card"
              >
                <span className="icon-box">
                  <Heart size={21} />
                </span>
                <div>
                  <strong>More than just a room.</strong>
                  <p>A little comfort. A sense of belonging.</p>
                </div>
              </motion.div>
              <p className="photo-note">Illustrative room image · Visit to see our actual rooms</p>
            </div>
          </div>
        </section>
        <PGMatcher reducedMotion={reducedMotion} onMatch={showMatch} />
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
        <motion.section {...reveal} className="site-container section about-grid" id="about">
          <motion.div variants={fadeUp} {...cardMotion} className="about-panel">
            <Quote className="quote-icon" size={30} />
            <p>
              Room to settle in.
              <br />
              Space to be yourself.
              <br />A home for your next chapter.
            </p>
            <p className="small">Welcome to Lotus Grand</p>
          </motion.div>
          <motion.div variants={fadeUp}>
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
          </motion.div>
        </motion.section>
        <motion.section {...reveal} className="section site-container" id="properties">
          <motion.div variants={fadeUp} className="section-heading">
            <span className="eyebrow">Our PGs in Chennai</span>
            <h2 className="section-title">Choose the address that fits your day.</h2>
            <p className="section-desc">
              Browse by category and find the stay that suits your routine. Rents shown are starting
              prices—current availability is confirmed by management.
            </p>
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="property-filters"
            role="group"
            aria-label="Filter PGs by category"
          >
            {propertyFilters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={propertyFilter === item.id}
                className={`property-filter${propertyFilter === item.id ? " is-active" : ""}`}
                onClick={() => setPropertyFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
          <motion.div
            key={propertyFilter}
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="properties-grid"
          >
            {visibleProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                reducedMotion={reducedMotion}
                onContact={openBooking}
                bestMatch={bestMatch?.property.id === property.id}
                beds={liveData.beds}
              />
            ))}
          </motion.div>
          {liveData.unavailable && (
            <p className="price-note">
              Current availability could not be loaded. Please contact management.
            </p>
          )}
          <p className="price-note">
            Starting rents shown where listed. Current rent, deposit and availability are confirmed
            by management before you book.
          </p>
        </motion.section>
        <FriendOffer
          reducedMotion={reducedMotion}
          onEnquire={() => {
            openBooking("thoraipakkam", "2-sharing");
            setWithFriend(true);
          }}
        />
        <motion.section {...reveal} className="rooms-section section" id="rooms">
          <div className="site-container">
            <motion.div variants={fadeUp} className="section-heading">
              <span className="eyebrow">A space that fits you</span>
              <h2 className="section-title">Find your kind of room.</h2>
              <p className="section-desc">
                A little more privacy or a little more company. Choose what feels right.
              </p>
            </motion.div>
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="rooms-grid"
            >
              {[2, 3, 4, 5].map((count) => (
                <motion.article
                  variants={fadeUp}
                  {...cardMotion}
                  className="room-card motion-card"
                  key={count}
                >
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
                  <motion.button
                    {...buttonMotion}
                    className="btn btn-outline"
                    onClick={() => openBooking("thoraipakkam", `${count}-sharing`)}
                  >
                    Enquire about room <ArrowUpRight size={14} />
                  </motion.button>
                </motion.article>
              ))}
            </motion.div>
            <p className="price-note">
              Indicative monthly rent <strong>₹6,500–₹10,000</strong> · Current prices and
              availability confirmed by management.
            </p>
          </div>
        </motion.section>
        <motion.section {...reveal} className="section site-container" id="amenities">
          <motion.div variants={fadeUp} className="section-heading">
            <span className="eyebrow">The everyday essentials</span>
            <h2 className="section-title">Less to worry about. More to enjoy.</h2>
            <p className="section-desc">Thoughtful comforts that help you feel at home.</p>
          </motion.div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="amenities-grid"
          >
            {amenities.map(({ icon: Icon, title, description }) => (
              <motion.div
                variants={fadeUp}
                {...cardMotion}
                className="amenity motion-card"
                key={title}
              >
                <span className="icon-box">
                  <Icon size={20} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <p className="price-note">
            Amenities listed in the supplied property details. Confirm room-specific facilities when
            you enquire.
          </p>
        </motion.section>
        <RoomGallery
          reducedMotion={reducedMotion}
          category={photoCategory}
          onCategory={(gallery) => {
            void navigate({ search: (previous) => ({ ...previous, gallery }), resetScroll: false });
          }}
          photos={liveData.photos}
        />
        <LotusDay reducedMotion={reducedMotion} />
        <motion.section {...reveal} className="location-section section" id="location">
          <CommuteExplorer
            reducedMotion={reducedMotion}
            category={commuteCategory}
            onCategory={(commute) => {
              void navigate({
                search: (previous) => ({ ...previous, commute }),
                resetScroll: false,
              });
            }}
          />
          <motion.div variants={stagger} className="site-container location-grid">
            <motion.div variants={fadeUp}>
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
              <motion.div variants={fadeUp} {...cardMotion} className="address motion-card">
                <MapPin size={19} />
                <p>
                  No 3/452H, Shree Homes, NIK Avenue,
                  <br />
                  opposite AKDR Gulf Village, Thoraipakkam,
                  <br />
                  Chennai, Tamil Nadu 600097
                </p>
              </motion.div>
              <motion.a
                {...buttonMotion}
                className="btn btn-outline"
                href="https://www.google.com/maps/search/?api=1&query=Lotus+Grand+Womens+PG+NIK+Avenue+Thoraipakkam+Chennai"
                target="_blank"
                rel="noreferrer"
              >
                Get directions <ArrowUpRight size={15} />
              </motion.a>
            </motion.div>
            <motion.div variants={fadeUp}>
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="property-photos"
              >
                <motion.button
                  variants={fadeUp}
                  {...cardMotion}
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
                </motion.button>
                <motion.button
                  variants={fadeUp}
                  {...cardMotion}
                  onClick={() => setGallery("street")}
                  aria-label="View neighborhood photo"
                >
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
                </motion.button>
              </motion.div>
              <p className="photo-note">Actual property photos supplied by management</p>
            </motion.div>
          </motion.div>
        </motion.section>
        <motion.section {...reveal} className="section site-container">
          <motion.div variants={fadeUp} className="section-heading">
            <span className="eyebrow">Good to know</span>
            <h2 className="section-title">A few questions, answered.</h2>
          </motion.div>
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
        </motion.section>
        <motion.section {...reveal} className="site-container cta-section">
          <div>
            <span className="eyebrow">Let's find your new home</span>
            <h2 className="mt-3">Your next chapter starts here.</h2>
            <p>Have a question? Want to visit? We'd love to hear from you.</p>
          </div>
          <motion.button
            {...buttonMotion}
            className="btn btn-primary"
            onClick={() => openBooking()}
          >
            Request a booking <ArrowRight size={16} />
          </motion.button>
        </motion.section>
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
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="footer-links"
            >
              <motion.a
                variants={fadeUp}
                {...cardMotion}
                href="tel:+919962310770"
                className="contact-block motion-card flex items-center gap-2"
              >
                <Phone size={14} /> +91 99623 10770
              </motion.a>
              <motion.a
                variants={fadeUp}
                {...cardMotion}
                href={createEnquiryUrl({ sharing: "", comfort: "", date: "", name: "" })}
                target="_blank"
                rel="noreferrer"
                className="contact-block motion-card flex items-center gap-2"
              >
                <MessageCircle size={15} /> WhatsApp
              </motion.a>
              <motion.a
                variants={fadeUp}
                {...cardMotion}
                href="https://www.instagram.com/womenspg_174/"
                target="_blank"
                rel="noreferrer"
                className="contact-block motion-card"
                aria-label="Visit our Instagram"
              >
                <Instagram size={17} />
              </motion.a>
            </motion.div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Lotus Grand Women's PG. All rights reserved.</span>
            <span>Thoraipakkam, Chennai · Please call to confirm visit timings.</span>
            <Link to="/owner">Owner access</Link>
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
              Share your preferences for {selectedProperty.name} with management on WhatsApp.
              Availability, final rent and payment terms will be confirmed before you book.
            </Dialog.Description>
            <div className="booking-fields">
              <label>
                Property
                <select
                  value={selectedProperty.id}
                  onChange={(e) => selectProperty(e.target.value)}
                >
                  {properties.map((property) => (
                    <option key={property.id} value={property.id}>
                      {property.shortName}
                    </option>
                  ))}
                </select>
              </label>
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
                    {selectedProperty.sharingOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Room type
                  <select value={comfort} onChange={(e) => setComfort(e.target.value)}>
                    {selectedProperty.comfortOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                Preferred move-in date
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </label>
              <label className="friend-checkbox">
                <input
                  type="checkbox"
                  checked={withFriend}
                  onChange={(event) => setWithFriend(event.target.checked)}
                />{" "}
                Booking with a friend
              </label>
              {withFriend && (
                <p className="offer-enquiry-note">
                  {qualifiesForFriendOffer(sharing)
                    ? "Two friends in Twin or Triple sharing: ask for ₹1,000 off in your quote."
                    : "The ₹1,000 friend offer applies to Twin or Triple sharing only. Choose an eligible room to include it."}
                </p>
              )}
            </div>
            <motion.a
              {...buttonMotion}
              href={createEnquiryUrl({
                sharing,
                comfort,
                date,
                name,
                property: selectedProperty.shortName,
                phone: selectedProperty.enquiryPhone,
                withFriend,
              })}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary modal-call"
            >
              <MessageCircle size={17} /> Send booking enquiry
            </motion.a>
            <a className="booking-phone" href={selectedProperty.phoneHref}>
              <Phone size={14} /> Prefer a call? {selectedProperty.phoneDisplay}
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

function PropertyCard({
  property,
  reducedMotion,
  onContact,
  bestMatch,
  beds,
}: {
  property: PropertyListing;
  reducedMotion: boolean;
  onContact: (id: PropertyListing["id"]) => void;
  bestMatch: boolean;
  beds: BedAvailability[];
}) {
  const [phoneVisible, setPhoneVisible] = useState(false);
  const fadeUp: Variants = {
    hidden: { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reducedMotion ? 0 : 0.5, ease: "easeOut" },
    },
  };
  const cardMotion = {
    whileHover: { y: reducedMotion ? 0 : -5 },
    transition: { duration: 0.25, ease: "easeOut" as const },
  };
  const buttonMotion = {
    whileHover: { y: reducedMotion ? 0 : -2 },
    whileTap: { scale: reducedMotion ? 1 : 0.98 },
    transition: { duration: 0.2, ease: "easeOut" as const },
  };

  return (
    <motion.article
      id={`property-${property.id}`}
      variants={fadeUp}
      {...cardMotion}
      className={`property-card motion-card${bestMatch ? " is-best-match" : ""}`}
    >
      {bestMatch && (
        <span className="best-match-badge">
          <Heart size={14} /> Best Match for You
        </span>
      )}
      <div className="property-card-head">
        <span className="icon-box">
          {property.category === "womens" ? <Heart size={21} /> : <Users size={21} />}
        </span>
        <span className="property-category">{property.categoryLabel}</span>
      </div>
      <h3>{property.name}</h3>
      <p className="property-badge">{property.badge}</p>
      <p className="property-location">
        <MapPin size={14} /> {property.location}
      </p>
      {property.startingRent ? (
        <p className="property-rent">
          {property.startingRent}
          <span> / month</span>
        </p>
      ) : (
        <p className="property-rent">Rent on request</p>
      )}
      {property.rentNote ? <p className="property-rent-note">{property.rentNote}</p> : null}
      <div className="property-facts">
        <div className="property-fact">
          <span>Occupancy</span>
          <strong>{property.occupancy}</strong>
        </div>
        <div className="property-fact">
          <span>Room type</span>
          <strong>{property.roomType}</strong>
        </div>
      </div>
      <p className="property-food">
        <Utensils size={14} /> {property.food}
      </p>
      {property.charges.length > 0 ? (
        <div className="charges-grid">
          {property.charges.map((charge) => (
            <div className="charge" key={charge.label}>
              <span>{charge.label}</span>
              <strong>{charge.value}</strong>
            </div>
          ))}
        </div>
      ) : (
        <p className="property-terms-note">{property.termsNote}</p>
      )}
      <div className="bed-status-list">
        <span className="property-block-label">Bed availability by sharing</span>
        {property.sharingOptions.map((option) => {
          const row = beds.find((bed) => bed.property_id === property.id && bed.sharing === option);
          return (
            <div className="bed-status-row" key={option}>
              <strong>{option}</strong>
              <span className="bed-status">
                <BedDouble size={13} />
                {availabilityLabel(row)}
              </span>
              {row?.updated_at && row.beds_left !== null && (
                <small>
                  Owner updated{" "}
                  {new Date(row.updated_at).toISOString().slice(0, 16).replace("T", " ")} UTC
                </small>
              )}
            </div>
          );
        })}
        <p className="property-room-note">
          Owner-maintained counts, not a reservation. Confirm before booking.
        </p>
      </div>
      {property.roomOptions ? (
        <div className="property-rooms">
          <span className="property-block-label">Supplied room configuration</span>
          <div className="property-room-list">
            {property.roomOptions.map((room) => (
              <div className="property-room" key={room.label}>
                <span>{room.label}</span>
                <strong>{room.note} · supplied listing</strong>
              </div>
            ))}
          </div>
          {property.roomOptionsNote ? (
            <p className="property-room-note">{property.roomOptionsNote}</p>
          ) : null}
        </div>
      ) : null}
      {property.suitableFor ? (
        <p className="property-suitable">
          <Users size={14} /> Suitable for {property.suitableFor.join(", ")}.
        </p>
      ) : null}
      {property.includedServices ? (
        <>
          <span className="property-block-label">Included services</span>
          <ul className="property-amenities">
            {property.includedServices.map((item) => (
              <li key={item}>
                <Check size={12} /> {item}
              </li>
            ))}
          </ul>
        </>
      ) : null}
      {property.amenitiesLabel ? (
        <span className="property-block-label">{property.amenitiesLabel}</span>
      ) : null}
      <ul className="property-amenities">
        {property.amenities.map((item) => (
          <li key={item}>
            <Check size={12} /> {item}
          </li>
        ))}
      </ul>
      {property.houseRules ? (
        <div className="property-rules">
          {property.houseRules.map((rule) => (
            <span className="property-rule" key={rule}>
              {rule}
            </span>
          ))}
        </div>
      ) : null}
      <div className="property-actions">
        {phoneVisible ? (
          <motion.a
            {...buttonMotion}
            className="btn btn-outline"
            href={property.phoneHref}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.25 }}
          >
            <Phone size={14} /> {property.phoneDisplay}
          </motion.a>
        ) : (
          <motion.button
            {...buttonMotion}
            type="button"
            className="btn btn-outline"
            onClick={() => setPhoneVisible(true)}
          >
            <Phone size={14} /> {property.revealLabel ?? "View Phone No."}
          </motion.button>
        )}
        <motion.button
          {...buttonMotion}
          type="button"
          className="btn btn-primary"
          onClick={() => onContact(property.id)}
        >
          Contact Owner <ArrowUpRight size={14} />
        </motion.button>
      </div>
    </motion.article>
  );
}
