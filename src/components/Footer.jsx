import { Link } from 'react-router-dom';
import { Clock, Instagram, Facebook, Youtube, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Logo } from './Navbar';
import { CATEGORIES, SHOP } from '../config';
import { enquiryLink } from '../lib/whatsapp';

export default function Footer() {
  return (
    <footer className="mt-24 bg-maroon-900 text-maroon-100">
      <div className="h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="container-x grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-5">
          <Logo light />
          <p className="max-w-xs text-sm leading-relaxed text-maroon-200/80">
            Comfortable, fashionable everyday wear for women — nighties, tops, maxis and quad sets at prices that feel good.
          </p>
          <div className="flex gap-3">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a key={i} href="#" aria-label="Social media (placeholder)" className="grid h-10 w-10 place-items-center rounded-full border border-maroon-600 text-maroon-100 transition hover:border-gold hover:bg-gold hover:text-maroon-900">
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-5 text-lg text-white">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            {[
              ['/', 'Home'],
              ['/new-arrivals', 'New Arrivals'],
              ['/wishlist', 'Wishlist'],
              ['/cart', 'Shopping Cart'],
              ['/account', 'Track Your Order'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-maroon-200/80 transition hover:pl-1 hover:text-gold-light">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-lg text-white">Shop by Category</h4>
          <ul className="space-y-3 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link to={`/category/${c.slug}`} className="text-maroon-200/80 transition hover:pl-1 hover:text-gold-light">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-lg text-white">Visit &amp; Contact</h4>
          <ul className="space-y-3.5 text-sm text-maroon-200/85">
            <li className="flex gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-gold" /> {SHOP.addressLine}
            </li>
            <li className="flex gap-3">
              <Phone size={17} className="mt-0.5 shrink-0 text-gold" /> {SHOP.phone}
            </li>
            <li className="flex gap-3">
              <Mail size={17} className="mt-0.5 shrink-0 text-gold" /> {SHOP.email}
            </li>
            <li className="flex gap-3">
              <Clock size={17} className="mt-0.5 shrink-0 text-gold" /> {SHOP.hours}
            </li>
          </ul>
          <a href={enquiryLink()} target="_blank" rel="noreferrer" className="btn-whatsapp btn-sm mt-5">
            <MessageCircle size={16} /> Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-maroon-700/60">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-maroon-300 sm:flex-row">
          <p>© {new Date().getFullYear()} Shanmuga Silks, Attur, Tamil Nadu. All rights reserved.</p>
          <Link to="/admin/login" className="text-maroon-400/70 hover:text-gold-light">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
