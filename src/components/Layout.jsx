import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { useStore } from '../context/Store.jsx';
import ChatWidget from './ChatWidget.jsx';
import { PHONE, whatsappUrl } from '../data.js';

const links = [
  ['Products', '/products'],
  ['Label studio', '/customize'],
  ['Our story', '/about'],
  ['Gallery', '/gallery'],
  ['Contact', '/contact'],
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { itemCount, dark, setDark, loadError } = useStore();
  const location = useLocation();

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="announcement"><span>MADE FOR MOMENTS THAT MATTER</span><span className="announce-dot">✳</span><span>PERSONALISED WATER, DELIVERED IN JAIPUR & CHOMU</span><a href={whatsappUrl('Hi WHITE DROP, I would love a quote for my event.')} target="_blank" rel="noreferrer">Let’s make yours <ArrowUpRight size={13} /></a></div>
      <header className="site-header">
        <Link to="/" className="brand" onClick={() => setOpen(false)} aria-label="WHITE DROP home">
          <span className="brand-mark">w<span>·</span></span><span className="brand-name">WHITE DROP<small>PURELY PERSONAL</small></span>
        </Link>
        <nav id="main-navigation" className={`main-nav ${open ? 'nav-open' : ''}`} aria-label="Main navigation">
          {links.map(([name, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>{name}</NavLink>)}
          <Link className="mobile-order-link" to="/order" onClick={() => setOpen(false)}>Your order <ShoppingBag size={16} /></Link>
        </nav>
        <div className="header-actions">
          <button className="icon-btn theme-toggle" type="button" aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} onClick={() => setDark(!dark)}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
          <Link className="cart-link" to="/order" aria-label={`Your cart, ${itemCount} items`}><ShoppingBag size={17} /><span>Your order</span><b>{itemCount}</b></Link>
          <a className="header-cta" href={whatsappUrl(`Hi WHITE DROP, please share a quote. You can call me on ${PHONE}.`)} target="_blank" rel="noreferrer">Get a quote <ArrowUpRight size={15} /></a>
          <button className="icon-btn menu-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </header>
      {loadError && <div className="app-alert" role="status">{loadError} You can still reach us on <a href={whatsappUrl('Hi WHITE DROP, I need help with an order.')} target="_blank" rel="noreferrer">WhatsApp</a>.</div>}
      <main id="main-content" tabIndex="-1" key={location.pathname}><Outlet /></main>
      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-brand"><Link to="/" className="brand"><span className="brand-mark">w<span>·</span></span><span className="brand-name">WHITE DROP<small>PURELY PERSONAL</small></span></Link><p>A little detail. A lasting impression.<br />Thoughtfully made for your moments.</p></div>
          <div className="footer-col"><span className="eyebrow">EXPLORE</span><Link to="/products">The collection</Link><Link to="/customize">Label studio</Link><Link to="/gallery">Our gallery</Link></div>
          <div className="footer-col"><span className="eyebrow">SAY HELLO</span><a href="tel:+918441895325">+91 84418 95325</a><a href={whatsappUrl('Hi WHITE DROP!')} target="_blank" rel="noreferrer">WhatsApp us</a><span>Jaipur & Chomu, Rajasthan</span></div>
          <div className="footer-note"><div className="footer-drop">✳</div><span>THE LITTLE THINGS<br />MAKE THE DAY.</span></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} WHITE DROP. Personalised for Jaipur & Chomu.</span><span>Personalised drinking water for meaningful gatherings.</span><Link to="/admin">Admin</Link></div>
      </footer>
      <ChatWidget />
    </>
  );
}
