import Image from "next/image";
import Boards from "./Boards";
import Gallery from "./Gallery";
import MenuTabs from "./MenuTabs";
import {
  DIRECTIONS_URL,
  INSTAGRAM_URL,
  ORDER_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  favourites,
} from "@/data/menu";

export function Hero() {
  return (
    <section className="hero" id="top">
      <Image
        src="/images/hero-combo.jpg"
        alt="Bun & Patty combo — smashed cheeseburger with house-cut fries and an ice-cold cola"
        fill
        priority
        sizes="100vw"
        className="hero-bg"
      />
      <div className="hero-overlay" />
      <div className="container hero-inner">
        <p className="eyebrow eyebrow-light">ByWard Market · Ottawa — 293 Dalhousie St</p>
        <h1>
          Freshly made burgers, <em>smashed</em> to order.
        </h1>
        <p className="hero-lead">
          100% AAA beef ground fresh every day, smashed on the griddle for crispy edges and a juicy
          centre. Crispy chicken, house-cut fries and loaded bowls — made fresh, the moment you order.
        </p>
        <p className="deal-pill">
          Make it a combo — Any burger + side = <strong>Free drink</strong>
        </p>
        <div className="hero-actions">
          <a className="btn btn-green" href={ORDER_URL} target="_blank" rel="noreferrer">Order Online</a>
          <a className="btn btn-outline-light" href="#menu">View Menu</a>
        </div>
        <ul className="hero-stats">
          <li><strong>100% AAA Beef</strong><span>Ground fresh daily</span></li>
          <li><strong>No Fillers</strong><span>No additives, ever</span></li>
          <li><strong>House-Cut Fries</strong><span>Dedicated fryers</span></li>
        </ul>
      </div>
    </section>
  );
}

export function Marquee() {
  const items = ["Smashed Beef", "Crispy Chicken", "House-Cut Fries", "Loaded Bowls", "Fresh · Tasty · Local"];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <span key={i}>{item} ✦</span>
        ))}
      </div>
    </div>
  );
}

export function Deal() {
  const steps = [
    { n: "1", title: "Choose your burger", text: "Smash, crispy chicken, grilled or veggie — from $8.99." },
    { n: "2", title: "Choose your style", text: "Regular or spicy, with burger sauce, lettuce, tomato, onion & pickle." },
    { n: "3", title: "Choose your side", text: "House-cut fries, onion rings or poutine." },
    { n: "+", title: "Drink is on us", text: "Your drink is free with every burger + side combo." },
  ];
  return (
    <section className="section section-dark" id="deal">
      <div className="container deal-grid">
        <div>
          <p className="eyebrow eyebrow-light">Make it a combo</p>
          <h2 className="section-title light">Free drink. <em>Every combo.</em></h2>
          <p className="section-lead light">
            Buy any burger + side and get a <strong>FREE drink</strong> — on every burger on the menu.
          </p>
          <ol className="deal-steps">
            {steps.map((s) => (
              <li key={s.n}>
                <span className="step-num">{s.n}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <a className="btn btn-green" href={ORDER_URL} target="_blank" rel="noreferrer">Order Online</a>
        </div>
        <figure className="deal-photo">
          <Image
            src="/images/cola.jpg"
            alt="Ice-cold cola with ice — free with every burger and side combo"
            width={1000}
            height={1000}
            className="deal-image"
          />
          <figcaption>Your Drink — Free</figcaption>
        </figure>
      </div>
    </section>
  );
}

const signatures = [
  {
    no: "No. 01",
    title: "Smashed Beef Patties",
    text: "We use 100% AAA beef, ground fresh every day with no additives or fillers. On order, we smash your patty on the griddle and season it with our house seasoning — crispy, lacy edges with a juicy centre.",
    tags: ["100% AAA beef", "Ground fresh daily", "House seasoning"],
    priceLabel: "Smash burgers from",
    price: "$8.99",
    image: "/images/signature-double.jpg",
    alt: "Double smashed beef cheeseburger with melted cheese, lettuce, tomato, onion and pickles",
  },
  {
    no: "No. 02",
    title: "Crispy Chicken Patties",
    text: "Our crispy chicken and spicy crispy chicken patties are cooked fresh on order in refined peanut oil until golden and crisp. The spicy version is seasoned with a blend of spices before it ever hits the fryer.",
    tags: ["Classic or spicy", "Fried to order", "Refined peanut oil"],
    priceLabel: "Crispy Chicken",
    price: "$9.99",
    image: "/images/signature-crispy.jpg",
    alt: "Crispy chicken burger with lettuce, tomato and sauce",
  },
  {
    no: "No. 03",
    title: "Loaded Bowls",
    text: "It starts with fresh-cut fries, plenty of cheese and a generous pour of savoury sauce. Top it with freshly prepared crispy chicken or a smashed beef patty, then make it your own with extra toppings.",
    tags: ["Crispy chicken or smashed beef", "Extra toppings"],
    priceLabel: "Loaded bowls from",
    price: "$13.99",
    image: "/images/loaded-bowl.jpg",
    alt: "Loaded bowl with fries, cheese and crispy chicken",
  },
];

export function Signatures() {
  return (
    <section className="section" id="signatures">
      <div className="container">
        <p className="eyebrow">Our Signature Favourites</p>
        <div className="section-head">
          <h2 className="section-title">The ones people <em>come back</em> for.</h2>
          <p className="section-lead">
            Everything starts fresh and is cooked to order — nothing sits under a heat lamp waiting for you.
          </p>
        </div>
        <div className="signature-grid">
          {signatures.map((s) => (
            <article key={s.no} className="signature-card">
              <div className="signature-photo">
                <Image src={s.image} alt={s.alt} width={1100} height={733} className="signature-image" />
                <span className="signature-no">{s.no}</span>
              </div>
              <div className="signature-body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul className="tag-list">
                  {s.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <p className="signature-price">
                  <span>{s.priceLabel}</span>
                  <strong>{s.price}</strong>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MenuSection() {
  return (
    <section className="section section-dark" id="menu">
      <div className="container">
        <p className="eyebrow eyebrow-light">The Menu</p>
        <div className="section-head">
          <h2 className="section-title light">Full menu. <em>Real prices.</em></h2>
          <p className="section-lead light">
            Everything made fresh to order in the ByWard Market. Pick a category — and remember, any
            burger + side comes with a free drink.
          </p>
        </div>

        <h3 className="favourites-title">Menu Favourites</h3>
        <p className="favourites-lead">Our five most-loved — the full menu with every price is just below.</p>
        <div className="favourites-grid">
          {favourites.map((f) => (
            <article key={f.name} className="favourite-card">
              <Image src={f.image} alt={f.alt} width={580} height={290} className="favourite-image" />
              <div className="favourite-body">
                <h4>{f.name}</h4>
                <p>{f.blurb}</p>
                <strong className="favourite-price">{f.price}</strong>
              </div>
            </article>
          ))}
        </div>
        <p className="favourites-cta">
          <a className="btn btn-green" href="#full-menu">View Full Menu</a>
        </p>

        <MenuTabs />

        <div className="menu-combo-banner">
          <p>
            Make it a combo — Buy any burger + side and get a <strong>FREE drink</strong>.
          </p>
          <a className="btn btn-dark" href={ORDER_URL} target="_blank" rel="noreferrer">Order Online</a>
        </div>
        <p className="menu-footnote">
          Order in store at 293 Dalhousie Street, or through Uber Eats. Heads up: our fryers use peanut oil.{" "}
          <a href={ORDER_URL} target="_blank" rel="noreferrer">Order through Uber Eats →</a>
        </p>
      </div>
    </section>
  );
}

export function BoardsSection() {
  return (
    <section className="section" id="boards">
      <div className="container">
        <p className="eyebrow">Straight From The Counter</p>
        <div className="section-head">
          <h2 className="section-title">Our menu <em>boards.</em></h2>
          <p className="section-lead">
            The same boards you see in store — every burger, side, add-on and price. Tap any board to see it full size.
          </p>
        </div>
        <Boards />
      </div>
    </section>
  );
}

export function Craft() {
  const rules = [
    {
      kicker: "First",
      title: "Ground fresh, daily",
      text: "Our 100% AAA beef is ground fresh every day in-house — no additives, no fillers, nothing you wouldn't put in it yourself.",
    },
    {
      kicker: "Then",
      title: "Smashed to order",
      text: "Each patty is smashed on the griddle the moment you order and seasoned with our house blend, for crispy edges and a juicy centre.",
    },
    {
      kicker: "Always",
      title: "Dedicated fryers",
      text: "Our house-cut fries are gluten-free and get their own dedicated fryers. Chicken cooks separately, in the same highly refined, cholesterol-free peanut oil.",
    },
  ];
  return (
    <section className="section section-tint" id="craft">
      <div className="container">
        <p className="eyebrow">About Bun &amp; Patty</p>
        <div className="section-head">
          <h2 className="section-title">Fresh food. <em>Made to order.</em></h2>
          <p className="section-lead">
            Smash burgers, crispy chicken burgers and house-cut fries in the heart of Ottawa&apos;s
            ByWard Market — with a few rules we never break.
          </p>
        </div>
        <div className="craft-grid">
          <figure className="craft-photo craft-photo-tall">
            <Image src="/images/chef.jpg" alt="Chef holding a fresh plate, with spices and herbs behind" width={1000} height={1216} className="craft-image" />
          </figure>
          <div className="craft-rules">
            <p className="craft-kicker">House seasoning, made fresh</p>
            {rules.map((r) => (
              <article key={r.title} className="craft-rule">
                <span>{r.kicker}</span>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
              </article>
            ))}
          </div>
          <figure className="craft-photo">
            <Image
              src="/images/counter.jpg"
              alt="Inside Bun & Patty — the order counter with digital menu screens above the kitchen"
              width={865}
              height={611}
              className="craft-image"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

export function GallerySection() {
  return (
    <section className="section" id="gallery">
      <div className="container">
        <p className="eyebrow">Gallery</p>
        <div className="section-head">
          <h2 className="section-title">Inside <em>Bun &amp; Patty.</em></h2>
          <p className="section-lead">
            The dining room, the mural wall, the counter — and the food that brings people in. Tap any
            photo to see it full size.
          </p>
        </div>
        <Gallery />
      </div>
    </section>
  );
}

export function Visit() {
  return (
    <section className="section section-tint" id="visit">
      <div className="container visit-grid">
        <figure className="visit-photo">
          <Image
            src="/images/storefront.jpg"
            alt="Bun & Patty storefront — smash burgers, chicken burgers and house-cut fries — with the open sign on"
            width={1274}
            height={1234}
            className="visit-image"
          />
        </figure>
        <div>
          <p className="eyebrow">Visit Us</p>
          <h2 className="section-title">Come <em>hungry.</em></h2>
          <p className="visit-address">
            293 Dalhousie Street, Unit 101
            <br />
            ByWard Market, Ottawa, ON K1N 7E5
          </p>
          <p className="section-lead">
            Find us in the ByWard Market, or order Bun &amp; Patty through Uber Eats and let it come to you.
          </p>
          <div className="visit-actions">
            <a className="btn btn-green" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">Get Directions</a>
            <a className="btn btn-outline-dark" href={PHONE_HREF}>Call {PHONE_DISPLAY}</a>
          </div>
          <dl className="visit-info">
            <div><dt>Address</dt><dd>293 Dalhousie St, Unit 101</dd></div>
            <div><dt>Neighbourhood</dt><dd>ByWard Market, Ottawa</dd></div>
            <div><dt>Phone</dt><dd><a href={PHONE_HREF}>{PHONE_DISPLAY}</a></dd></div>
            <div>
              <dt>Instagram</dt>
              <dd><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">@bunandpattycanada</a></dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd><a href={ORDER_URL} target="_blank" rel="noreferrer">Order on Uber Eats</a></dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="footer-brand">BUN<span>&amp;</span>PATTY</p>
        <div className="footer-row">
          <p>© 2026 Bun &amp; Patty · 293 Dalhousie Street, Ottawa</p>
          <nav aria-label="Footer">
            <a href="#menu">Menu</a>
            <a href="#craft">Our Craft</a>
            <a href="#contact">Contact</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a>
            <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
