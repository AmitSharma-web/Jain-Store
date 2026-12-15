import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Clock,
  Feather,
  Mail,
  MapPin,
  Phone,
  Quote,
  Scissors,
  Sparkles,
} from "lucide-react";
import TextileArt from "../components/TextileArt";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import ProductCard from "../components/ProductCard";
import Stars from "../components/Stars";
import { Ornament, WhatsAppIcon } from "../components/Icons";
import { useSettings } from "../context/SettingsContext";
import { api } from "../lib/api";
import { CATEGORIES } from "../lib/constants";
import {
  formatDate,
  money,
  telLink,
  waLink,
  whatsappGeneralMessage,
} from "../lib/format";

const MARQUEE = [
  "Pure cotton",
  "Boski silk",
  "Chikankari",
  "Zardozi",
  "Velvet",
  "Organza",
  "Lawn",
  "Karandi",
  "Raw silk",
  "Wool suiting",
];

const PILLARS = [
  {
    icon: Feather,
    title: "Chosen by hand",
    text: "Every bolt is selected in person for its hand, fall and colour-fastness — not ordered from a catalogue.",
  },
  {
    icon: Sparkles,
    title: "Honest pricing",
    text: "Sourced directly from mills and ateliers. Fair prices all year, without seasonal mark-ups.",
  },
  {
    icon: Scissors,
    title: "Cut to your measure",
    text: "In-house stitching and alterations, with a fitting that feels quietly, unmistakably yours.",
  },
  {
    icon: BadgeCheck,
    title: "Cared for after",
    text: "Care guidance, repairs and re-fitting long after a piece leaves the house.",
  },
];

function SkeletonCard() {
  return (
    <div className="p-card p-card--skeleton" aria-hidden="true">
      <div className="skeleton skeleton--art" />
      <div className="p-card__body">
        <div className="skeleton skeleton--line skeleton--short" />
        <div className="skeleton skeleton--line" />
        <div className="skeleton skeleton--line skeleton--short" />
      </div>
    </div>
  );
}

export default function Home() {
  const { settings } = useSettings();
  const [featured, setFeatured] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [reviewMeta, setReviewMeta] = useState({
    averageRating: 0,
    approvedCount: 0,
  });
  const [loading, setLoading] = useState(true);
  const [reviewLoading, setReviewLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    api("/products?featured=true&limit=8")
      .then((data) => {
        if (!cancelled) setFeatured(data.items || []);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    api("/reviews?limit=6")
      .then((data) => {
        if (cancelled) return;
        setReviews(data.items || []);
        setReviewMeta({
          averageRating: data.averageRating || 0,
          approvedCount: data.approvedCount || 0,
        });
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setReviewLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const years = Math.max(
    1,
    new Date().getFullYear() -
      (Number.parseInt(settings.established, 10) || 2016),
  );

  return (
    <>
      <section className="hero">
        <div className="hero__bg" data-parallax="0.32" aria-hidden="true">
          <span className="hero__grain" />
          <span className="hero__glow hero__glow--one" />
          <span className="hero__glow hero__glow--two" />
          <span className="hero__ring" />
          <span className="hero__rule hero__rule--one" />
          <span className="hero__rule hero__rule--two" />
        </div>

        <div className="container hero__inner">
          <div className="hero__copy">
            <Reveal>
              <p className="eyebrow eyebrow--light">
                Lahore · Est. {settings.established} · The Fabric House
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="hero__title">
                Wo-men for the <em>moments</em> that become memories.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="hero__lead">
                Fine fabric for men, and considered ready-to-wear for women —
                from everyday cotton to bridal zardozi. Chosen by hand, priced
                with honesty, finished with care.
              </p>
            </Reveal>
            <Reveal delay={240} className="hero__actions">
              <Link to="/collections" className="btn btn--gold">
                Explore the collections{" "}
                <ArrowRight size={15} strokeWidth={1.6} />
              </Link>
              <a
                href={waLink(
                  settings.whatsapp,
                  whatsappGeneralMessage(settings),
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn--ghost"
              >
                <WhatsAppIcon size={16} /> Chat with a stylist
              </a>
            </Reveal>

            <Reveal delay={320} className="hero__stats">
              <div className="hero__stat">
                <strong>
                  {years}
                  <span>+</span>
                </strong>
                <span>Years of craft</span>
              </div>
              <span className="hero__stat-rule" aria-hidden="true" />
              <div className="hero__stat">
                <strong>
                  1,200<span>+</span>
                </strong>
                <span>Fabrics &amp; pieces</span>
              </div>
              <span className="hero__stat-rule" aria-hidden="true" />
              <div className="hero__stat">
                <strong>
                  4.9<span>★</span>
                </strong>
                <span>Client rating</span>
              </div>
            </Reveal>
          </div>

          <div className="hero__stage" aria-hidden="true">
            <span className="hero__stage-ring" data-parallax="0.14" />
            <div className="hero__panel hero__panel--one" data-parallax="-0.14">
              <img
                src="/images/products/zohra-velvet-shawl.jpg"
                alt="Zohra Velvet Shawl in wine"
              />
              <span className="hero__panel-label">Velvet · Wine</span>
            </div>
            <div className="hero__panel hero__panel--two" data-parallax="0.16">
              <img
                src="/images/products/kohsar-boski.jpg"
                alt="Kohsar Pure Boski silk"
              />
              <span className="hero__panel-label">Boski · Ivory</span>
            </div>
            <div className="hero__panel hero__panel--three" data-parallax="-0.24">
              <img
                src="/images/products/noor-chikankari.jpg"
                alt="Noor Chikankari Kurta"
              />
              <span className="hero__panel-label">Chikankari · Ivory</span>
            </div>
            <div className="hero__badge" data-parallax="-0.3">
              <span className="hero__badge-star">✦</span>
              <span>Handpicked</span>
              <strong>in Lahore</strong>
            </div>
            <span className="hero__side-note">
              Fabric · Craft · Since {settings.established}
            </span>
          </div>
        </div>

        <a href="#collections" className="hero__scroll">
          <span>Discover</span>
          <span className="hero__scroll-line" />
        </a>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...MARQUEE, ...MARQUEE].map((item, index) => (
            <span className="marquee__item" key={`${item}-${index}`}>
              {item}
              <span className="marquee__dot">✦</span>
            </span>
          ))}
        </div>
      </div>

      <section className="section" id="collections">
        <div className="container">
          <SectionHeading
            eyebrow="The Collections"
            title={
              <>
                Five worlds, one <em>standard</em>.
              </>
            }
            lead="From the weight of a winter karandi to the shimmer of bridal zardozi — a considered edit for every occasion."
            action="View all pieces"
            actionTo="/collections"
          />

          <div className="collections-grid">
            {CATEGORIES.map((category, index) => (
              <Reveal
                key={category.id}
                delay={index * 95}
                className={`collection-card collection-card--${index + 1}`}
              >
                <Link
                  to={`/collections/${category.id}`}
                  className="collection-card__link"
                >
                  <div className="collection-card__art">
                    <img
                      src={category.image}
                      alt={category.label}
                      loading="lazy"
                    />
                  </div>
                  <span className="collection-card__shade" />
                  <span className="collection-card__index">0{index + 1}</span>
                  <div className="collection-card__body">
                    <h3>{category.label}</h3>
                    <p>{category.blurb}</p>
                  </div>
                  <span className="collection-card__arrow">
                    <ArrowUpRight size={18} strokeWidth={1.4} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft" id="edit">
        <div className="container">
          <SectionHeading
            eyebrow="The Edit"
            title={
              <>
                Signature pieces, <em>quietly</em> beautiful.
              </>
            }
            lead="A handful of favourites from the floor this week. Each one can be tailored to your measure."
            action="Browse everything"
            actionTo="/collections"
          />

          <div className="products-grid">
            {loading
              ? Array.from({ length: 4 }).map((_, index) => <SkeletonCard key={index} />)
              : featured.slice(0, 8).map((product, index) => (
                  <Reveal key={product.id} delay={(index % 4) * 90}>
                    <ProductCard product={product} />
                  </Reveal>
                ))}
          </div>

          {!loading && featured.length === 0 && (
            <p className="section__empty">
              The edit is being refreshed.{" "}
              <Link to="/collections">See the full collection.</Link>
            </p>
          )}
        </div>
      </section>

      <section className="section story" id="story">
        <div className="container story__grid">
          <Reveal className="story__art">
            <div className="story__panel story__panel--one" data-parallax="0.18">
              <img
                src="/images/editorial/story-atelier-1.jpg"
                alt="Meri Bulbul atelier cutting table and fabric bolts"
                loading="lazy"
              />
            </div>
            <div className="story__panel story__panel--two" data-parallax="-0.22">
              <img
                src="/images/products/dastan-raw-silk.jpg"
                alt="Hand-selected raw silk fabric drape"
                loading="lazy"
              />
            </div>
            <div className="story__stamp" data-parallax="-0.3">
              <span>Est.</span>
              <strong>{settings.established}</strong>
              <span>Lahore</span>
            </div>
            <span className="story__caption">
              A house of fabric, not a warehouse.
            </span>
          </Reveal>

          <Reveal delay={120} className="story__copy">
            <p className="eyebrow">The House</p>
            <h2 className="story__title">
              We believe good fabric <em>changes</em> how you carry yourself.
            </h2>
            <Ornament className="story__ornament" />
            <p>
              Meri Bulbul began with a single shelf of hand-picked cotton in
              Lahore — and a simple frustration: beautiful fabric was either
              hard to find or quietly overpriced.
            </p>
            <p>
              Today we source directly from mills, weavers and ateliers across
              Pakistan and beyond. Every piece is touched, draped and worn by
              our team before it reaches the floor. Nothing arrives by accident.
            </p>
            <p>
              Men come to us for suiting, karandi and boski. Women for lawn,
              chikankari, chiffon and bridal. Everyone comes back for the same
              reason — the feeling of a piece that was chosen, not simply sold.
            </p>

            <ul className="story__points">
              <li>
                <span>01</span> Direct-from-mill sourcing, no middlemen
              </li>
              <li>
                <span>02</span> In-house tailoring and bridal fittings
              </li>
              <li>
                <span>03</span> Honest pricing, all year round
              </li>
            </ul>

            <p className="story__signature">
              — The House of {settings.storeName}
            </p>
            <Link to="/collections" className="text-link">
              Explore the fabric library{" "}
              <ArrowRight size={15} strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section promise">
        <div className="container">
          <SectionHeading
            eyebrow="The Meri Bulbul Promise"
            title={
              <>
                Four things we will <em>never</em> compromise.
              </>
            }
            center
          />
          <div className="pillars">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={index * 95} className="pillar">
                  <span className="pillar__number">0{index + 1}</span>
                  <span className="pillar__icon">
                    <Icon size={22} strokeWidth={1.2} />
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--soft reviews-home" id="reviews">
        <div className="container">
          <div className="reviews-home__head">
            <SectionHeading
              eyebrow="Client Notes"
              title={
                <>
                  Kind words from our <em>people</em>.
                </>
              }
              lead="Unedited notes from clients who have taken a piece home."
            />
            <Reveal className="reviews-home__score">
              <strong>{reviewMeta.averageRating || "4.9"}</strong>
              <Stars rating={reviewMeta.averageRating || 4.9} size={15} />
              <span>
                {reviewMeta.approvedCount
                  ? `Based on ${reviewMeta.approvedCount} client notes`
                  : "Loved by our clients"}
              </span>
            </Reveal>
          </div>

          <div className="reviews-grid">
            {reviewLoading
              ? Array.from({ length: 3 }).map((_, index) => (
                  <div className="review-card" key={index}>
                    <div className="skeleton skeleton--line skeleton--short" />
                    <div className="skeleton skeleton--line" />
                    <div className="skeleton skeleton--line" />
                  </div>
                ))
              : reviews.slice(0, 3).map((review, index) => (
                  <Reveal key={review.id} delay={index * 100} className="review-card">
                    <Quote size={22} strokeWidth={1} className="review-card__quote" />
                    <Stars rating={review.rating} size={13} />
                    <p className="review-card__text">“{review.text}”</p>
                    <div className="review-card__foot">
                      <div>
                        <strong>{review.name}</strong>
                        <span>
                          {review.product || "Meri Bulbul client"}
                          {review.createdAt
                            ? ` · ${formatDate(review.createdAt)}`
                            : ""}
                        </span>
                      </div>
                    </div>
                  </Reveal>
                ))}
          </div>

          <Reveal className="reviews-home__actions">
            <Link to="/reviews" className="btn btn--outline">
              Read all reviews <ArrowRight size={15} strokeWidth={1.5} />
            </Link>
            <Link to="/reviews#write" className="text-link">
              Share your experience
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact__art" data-parallax="0.28" aria-hidden="true">
          <TextileArt
            palette="emerald"
            motif="zari"
            type={null}
            seal={false}
            frame={false}
          />
        </div>
        <div className="container contact__grid">
          <Reveal className="contact__copy">
            <p className="eyebrow eyebrow--light">Visit · Enquire</p>
            <h2 className="contact__title">
              Let’s find your <em>fabric</em>.
            </h2>
            <Ornament className="contact__ornament" />
            <p className="contact__lead">
              Send us a photograph, a colour, or simply a feeling. We’ll reply
              with options, prices and honest advice — no pressure, ever.
            </p>

            <ul className="contact__details">
              <li>
                <MapPin size={16} strokeWidth={1.3} />
                <span>
                  {settings.address}
                  {settings.mapUrl && (
                    <a href={settings.mapUrl} target="_blank" rel="noreferrer">
                      Open in maps
                    </a>
                  )}
                </span>
              </li>
              <li>
                <Clock size={16} strokeWidth={1.3} />
                <span>{settings.hours}</span>
              </li>
              <li>
                <Phone size={16} strokeWidth={1.3} />
                <a href={telLink(settings.phone)}>{settings.phone}</a>
              </li>
              <li>
                <Mail size={16} strokeWidth={1.3} />
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </li>
            </ul>

            <p className="contact__note">
              Walk-ins welcome. Appointments recommended for bridal and bespoke.
            </p>
          </Reveal>

          <Reveal delay={120} className="contact__actions">
            <a
              className="contact-card contact-card--wa"
              href={waLink(settings.whatsapp, whatsappGeneralMessage(settings))}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-card__icon">
                <WhatsAppIcon size={26} />
              </span>
              <span className="contact-card__eyebrow">
                WhatsApp · Fastest reply
              </span>
              <strong>{settings.phone}</strong>
              <p>
                Send a photo of what you have in mind — we’ll reply with
                options.
              </p>
              <span className="contact-card__cta">
                Start a chat <ArrowUpRight size={16} strokeWidth={1.5} />
              </span>
            </a>

            <a
              className="contact-card contact-card--call"
              href={telLink(settings.phone)}
            >
              <span className="contact-card__icon">
                <Phone size={24} strokeWidth={1.3} />
              </span>
              <span className="contact-card__eyebrow">Call the atelier</span>
              <strong>{settings.phone}</strong>
              <p>
                Speak to a stylist about fabric, fittings or a bridal
                appointment.
              </p>
              <span className="contact-card__cta">
                Call now <ArrowUpRight size={16} strokeWidth={1.5} />
              </span>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
