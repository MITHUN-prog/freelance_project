import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, HeartHandshake, MessageCircle, Sparkles, Star, Wallet, Shirt } from 'lucide-react';
import GarmentArt from '../components/GarmentArt';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../config';
import { enquiryLink } from '../lib/whatsapp';

function Hero() {
  const { products } = useStore();
  const pick = (cat) => products.find((p) => p.category === cat && p.isBest) || products.find((p) => p.category === cat);
  const maxi = pick('maxis');
  const nighty = pick('nighties');
  const top = pick('tops');
  const art = (p, color) => (
    <GarmentArt category={p.category} base={color || p.colors[0].hex} accent={p.accent} bg={p.bg} pattern={p.pattern} />
  );
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-beige via-cream to-cream">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-maroon-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-gold-light/40 blur-3xl" />
      <div className="container-x relative grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <div className="animate-fadeUp">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            <Sparkles size={13} /> New season collection
          </span>
          <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.08] text-maroon-800 sm:text-6xl lg:text-[4.2rem]">
            Everyday Comfort, <em className="font-medium not-italic text-maroon-600">Beautifully</em> Styled.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
            Welcome to Shanmuga Silks, Attur — your neighbourhood destination for soft nighties, easy tops, flowing maxis and
            complete quad sets. Honest prices, lovely fabrics, and styles you’ll reach for every day.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/new-arrivals" className="btn-primary px-8">
              Shop Now <ArrowRight size={16} />
            </Link>
            <a href="#collections" className="btn-outline px-8">
              Explore Collections
            </a>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-sand pt-6">
            {[
              ['4', 'Curated categories'],
              ['24+', 'Fresh styles'],
              ['4.6★', 'Customer love'],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-display text-2xl font-bold text-maroon-700">{n}</dt>
                <dd className="text-xs text-ink/55">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* composed fashion banner */}
        <div className="relative mx-auto h-[420px] w-full max-w-md sm:h-[540px] lg:h-[580px] lg:max-w-none">
          <div className="absolute inset-x-6 inset-y-4 rounded-[2.5rem] bg-maroon-700/90" />
          <div className="absolute inset-x-6 inset-y-4 rounded-[2.5rem] border border-gold/50" style={{ transform: 'translate(10px,10px)' }} />
          <div className="absolute left-[18%] top-0 h-[78%] w-[52%] animate-floaty overflow-hidden rounded-3xl border-4 border-cream shadow-soft">
            {art(maxi, maxi.colors[0].hex)}
          </div>
          <div className="absolute -left-1 bottom-2 h-[44%] w-[38%] animate-floaty-slow overflow-hidden rounded-3xl border-4 border-cream shadow-soft sm:left-2">
            {art(nighty)}
          </div>
          <div className="absolute -right-1 bottom-10 h-[48%] w-[40%] animate-floaty overflow-hidden rounded-3xl border-4 border-cream shadow-soft sm:right-1" style={{ animationDelay: '1.2s' }}>
            {art(top, top.colors[1].hex)}
          </div>
          <div className="absolute right-0 top-8 rounded-2xl bg-white px-4 py-3 shadow-soft sm:right-[-6px]">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">Starting from</p>
            <p className="font-display text-2xl font-bold text-maroon-700">₹299</p>
          </div>
        </div>
      </div>

      {/* marquee */}
      <div className="overflow-hidden border-y border-sand/80 bg-maroon-800 py-3 text-sm text-maroon-100">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[...Array(2)].flatMap((_, k) =>
            ['Nighties', 'Tops', 'Maxis', 'Quad Sets', 'Free delivery above ₹999', 'Order on WhatsApp', 'Pure Cotton Comfort'].map((t) => (
              <span key={t + k} className="flex items-center gap-12">
                {t} <span className="text-gold">✦</span>
              </span>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

function Categories() {
  const { products } = useStore();
  return (
    <section id="collections" className="container-x scroll-mt-28 py-20">
      <Reveal>
        <SectionHeading eyebrow="Our Collections" title="Shop by Category" subtitle="Four collections, thoughtfully made for women who value comfort and style." />
      </Reveal>
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {CATEGORIES.map((c, i) => {
          const p = products.find((x) => x.category === c.slug && x.isBest) || products.find((x) => x.category === c.slug);
          const count = products.filter((x) => x.category === c.slug).length;
          return (
            <Reveal key={c.slug} delay={i * 90}>
              <Link to={`/category/${c.slug}`} className="group relative block overflow-hidden rounded-3xl bg-beige shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-soft">
                <div className="aspect-[4/5] overflow-hidden">
                  <div className="h-full transition-transform duration-700 group-hover:scale-110">
                    {p && <GarmentArt category={c.slug} base={p.colors[0].hex} accent={p.accent} bg={c.bg} pattern={p.pattern} />}
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/85 via-maroon-900/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">
                  <p className="text-[11px] uppercase tracking-widest text-gold-light">{count} styles</p>
                  <h3 className="mt-1 text-2xl font-semibold sm:text-3xl">{c.name}</h3>
                  <p className="mt-1 hidden text-xs text-white/75 sm:block">{c.blurb}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-maroon-800 transition group-hover:bg-gold">
                    Shop Now <ArrowRight size={13} className="transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function NewArrivals() {
  const { products } = useStore();
  const list = products.filter((p) => p.isNew).slice(0, 8);
  return (
    <section className="bg-white/60 py-20">
      <div className="container-x">
        <Reveal>
          <SectionHeading eyebrow="Just In" title="New Arrivals" subtitle="Fresh prints and fabrics, hand-picked for this season." />
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 80}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <Link to="/new-arrivals" className="btn-outline">
            View All New Arrivals <ArrowRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function BestSellers() {
  const { products } = useStore();
  const [tab, setTab] = useState('all');
  const list = products.filter((p) => p.isBest && (tab === 'all' || p.category === tab)).slice(0, 8);
  return (
    <section className="container-x py-20">
      <Reveal>
        <SectionHeading eyebrow="Most Loved" title="Best Sellers" subtitle="The styles our customers in Attur keep coming back for." />
      </Reveal>
      <div className="no-scrollbar mb-8 flex justify-start gap-2 overflow-x-auto sm:justify-center">
        {[{ slug: 'all', name: 'All' }, ...CATEGORIES].map((c) => (
          <button key={c.slug} onClick={() => setTab(c.slug)} className={`chip whitespace-nowrap px-5 py-2 text-sm ${tab === c.slug ? 'chip-active' : ''}`}>
            {c.name}
          </button>
        ))}
      </div>
      <div key={tab} className="grid animate-fadeIn grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    { icon: Wallet, title: 'Affordable Prices', text: 'Fashion that respects your budget — great styles starting at just ₹299.' },
    { icon: Shirt, title: 'Comfortable Fabrics', text: 'Pure cotton, muslin, rayon and more — soft on skin, easy to care for.' },
    { icon: BadgeCheck, title: 'Quality Products', text: 'Every piece is checked for stitching, colour and finish before it ships.' },
    { icon: HeartHandshake, title: 'Friendly Service', text: 'Call or WhatsApp us anytime — we’ll help with size, style and delivery.' },
  ];
  return (
    <section className="bg-maroon-800 py-20 text-white">
      <div className="container-x">
        <Reveal>
          <div className="mb-12 flex flex-col items-center gap-3 text-center">
            <span className="eyebrow !text-gold-light">Why Shanmuga Silks</span>
            <h2 className="text-3xl font-semibold sm:text-4xl">Why Choose Us</h2>
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent" />
          </div>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 90}>
              <div className="group h-full rounded-3xl border border-maroon-600/70 bg-maroon-700/40 p-7 transition duration-500 hover:-translate-y-1 hover:border-gold/60 hover:bg-maroon-700/70">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold/15 text-gold transition group-hover:bg-gold group-hover:text-maroon-900">
                  <Icon size={26} />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-maroon-100/75">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const t = [
    ['Lakshmi P.', 'Attur', 'The cotton nighty is so soft and the price is unbeatable. Already ordered a second one!'],
    ['Divya B.', 'Thalaivasal', 'Ordered a quad set on WhatsApp — delivered fast and the fit was perfect.'],
    ['Kavitha S.', 'Vazhapadi', 'Lovely maxi for the temple festival. Everyone asked where I bought it.'],
  ];
  return (
    <section className="container-x py-20">
      <Reveal>
        <SectionHeading eyebrow="Happy Customers" title="Loved Across Salem District" />
      </Reveal>
      <div className="grid gap-5 md:grid-cols-3">
        {t.map(([n, c, q], i) => (
          <Reveal key={n} delay={i * 100}>
            <figure className="card h-full p-7">
              <div className="mb-3 flex gap-0.5 text-gold">
                {[...Array(5)].map((_, k) => <Star key={k} size={16} className="fill-gold" />)}
              </div>
              <blockquote className="text-[15px] leading-relaxed text-ink/75">“{q}”</blockquote>
              <figcaption className="mt-5 text-sm font-semibold text-maroon-800">
                {n} <span className="font-normal text-ink/50">· {c}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function WhatsAppBanner() {
  return (
    <section className="container-x">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-maroon-700 to-maroon-900 px-6 py-12 text-center text-white sm:px-14">
          <div className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full border border-gold/30" />
          <div className="pointer-events-none absolute -bottom-16 -right-10 h-64 w-64 rounded-full border border-gold/20" />
          <h2 className="relative text-3xl font-semibold sm:text-4xl">Prefer to order on WhatsApp?</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-sm text-maroon-100/85 sm:text-base">
            Fill your cart, tap “Order on WhatsApp” at checkout — we’ll receive your complete order and confirm it personally.
          </p>
          <a href={enquiryLink()} target="_blank" rel="noreferrer" className="btn-whatsapp relative mt-7 px-8">
            <MessageCircle size={18} /> Chat with Us
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <NewArrivals />
      <BestSellers />
      <WhyUs />
      <Testimonials />
      <WhatsAppBanner />
    </>
  );
}
