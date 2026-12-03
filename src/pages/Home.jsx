import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Flower2, Heart, Sparkles, Waves } from 'lucide-react';
import { motion } from 'framer-motion';
import Bottle from '../components/Bottle.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { FAQS, PRODUCTS, whatsappUrl } from '../data.js';
import { useStore } from '../context/Store.jsx';
import { usePageMeta } from '../lib/seo.js';

export default function Home() {
  usePageMeta('WHITE DROP — A little detail. A lasting impression.', 'Personalised drinking water for weddings and events across Jaipur and Chomu. Create a custom label and request a delivery quote.');
  const [faqOpen, setFaqOpen] = useState(0);
  const { products } = useStore();
  const featured = products?.length ? products : PRODUCTS;

  return <div className="home-page">
    <section className="hero">
      <div className="hero-grain" />
      <div className="hero-copy">
        <div className="hero-kicker"><span className="kicker-line" /> A LITTLE DETAIL. A LASTING IMPRESSION.</div>
        <h1>Make room for<br /><em>the meaningful.</em></h1>
        <p>Personalised water for the day you’ve been dreaming of. Thoughtfully made for weddings, gatherings, and every beautiful in-between.</p>
        <div className="hero-actions"><Link className="button button-dark" to="/customize">Create your label <ArrowUpRight size={16} /></Link><a className="text-link" href={whatsappUrl('Hi WHITE DROP, I’d love a free quote for my event.')} target="_blank" rel="noreferrer">Get a free quote <ArrowRight size={16} /></a></div>
        <div className="hero-proof"><div className="proof-avatars"><span>✿</span><span>♡</span><span>✳</span></div><span>Little details, lovingly made<br /><strong>For your one-of-a-kind day</strong></span></div>
      </div>
      <div className="hero-art" aria-label="Personalised WHITE DROP water bottle">
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-blob" />
        <div className="hero-flowers flower-one">✿</div><div className="hero-flowers flower-two">✳</div><div className="hero-flowers flower-three">✧</div>
        <motion.div className="hero-bottle" animate={{ y: [0, -9, 0], rotate: [-1, 1, -1] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}><Bottle size="500 ml" label="Your names" tone="rose" /></motion.div>
        <div className="hero-caption"><span className="caption-line" /> A MOMENT, MADE YOURS</div>
        <div className="hero-stamp"><span>MADE<br />WITH<br />MEANING</span><Heart size={13} fill="currentColor" /></div>
      </div>
      <a className="scroll-cue" href="#why-white-drop"><ArrowDown size={14} /> SCROLL A LITTLE</a>
      <span className="hero-side-note">A BEAUTIFUL DAY STARTS WITH A LITTLE CARE</span>
    </section>

    <section id="why-white-drop" className="intro-section">
      <div className="intro-number">01 <span>— 04</span></div>
      <div className="intro-copy"><span className="eyebrow">MORE THAN A BOTTLE</span><h2>The kind of detail<br />they <em>remember.</em></h2></div>
      <p className="intro-text">The table is set. The flowers are just right. And there, waiting for each guest, is something made especially for your day. Little things say the most.</p>
    </section>

    <section className="products-section section-pad">
      <div className="section-topline"><span className="eyebrow">01 / THE COLLECTION</span><Link className="text-link" to="/products">Meet all three <ArrowRight size={15} /></Link></div>
      <SectionHeading title={<>Three sizes.<br /><em>All your own.</em></>} copy="A thoughtful touch at every table. Choose what feels right for your gathering." />
      <div className="product-teaser-grid">{featured.map((product, index) => <article className={`teaser-card teaser-${index + 1}`} key={product.id}>
        <div className="teaser-art"><span className="product-edition">NO. 0{index + 1} — {product.size}</span><Bottle size={product.size} label={index === 0 ? 'Your little day' : index === 1 ? 'A day to keep' : 'With love, always'} tone={product.color} /><span className="teaser-watermark">WHITE<br />DROP</span></div>
        <div className="teaser-info"><div><h3>{product.name}</h3><span>{product.ideal}</span></div><Link to="/products" className="round-arrow" aria-label={`View ${product.name}`}><ArrowUpRight size={17} /></Link></div>
      </article>)}</div>
      <div className="collection-note"><Waves size={16} /><span>Every bottle includes your own personal label. Prices are confirmed in your custom quote.</span><Link to="/products">Explore sizes <ArrowRight size={14} /></Link></div>
    </section>

    <section className="how-section">
      <div className="how-art"><div className="how-watermark">THE<br />RITUAL</div><Bottle size="500 ml" label="Made for you" tone="lilac" /><div className="how-note note-left">01 <span>CHOOSE WHAT FITS</span></div><div className="how-note note-right">A LITTLE<br />EXTRA LOVE <Heart size={13} /></div><div className="ripple ripple-a" /><div className="ripple ripple-b" /></div>
      <div className="how-content"><span className="eyebrow">02 / THREE LITTLE STEPS</span><h2>Easy as<br /><em>one, two, yours.</em></h2><p>We make it simple to add a thoughtful touch to your big day.</p>
        <ol className="steps"><li><span>01</span><div><h3>Choose your size</h3><p>Pick the bottle that feels right for your guests and your day.</p></div><Check size={17} /></li><li><span>02</span><div><h3>Make the label yours</h3><p>Add your names, date, logo, or a little line of love.</p></div><Check size={17} /></li><li><span>03</span><div><h3>We bring it to you</h3><p>We’ll confirm your details and deliver across Jaipur & Chomu.</p></div><Check size={17} /></li></ol>
        <Link className="button button-outline" to="/customize">Start designing <ArrowUpRight size={16} /></Link>
      </div>
    </section>

    <section className="occasions-section section-pad">
      <SectionHeading eyebrow="03 / MADE FOR YOUR MOMENT" title={<>Whatever the reason,<br /><em>make it yours.</em></>} centered />
      <div className="occasion-grid">
        <Link to="/customize" className="occasion-card occasion-wedding"><div className="occasion-number">01 / THE BIG YES</div><div className="occasion-symbol"><Heart /></div><div className="occasion-bottom"><h3>Weddings</h3><span>For your forever kind of day <ArrowUpRight size={15} /></span></div></Link>
        <Link to="/customize" className="occasion-card occasion-birthday"><div className="occasion-number">02 / ANOTHER TRIP ROUND THE SUN</div><div className="occasion-symbol"><Sparkles /></div><div className="occasion-bottom"><h3>Birthdays</h3><span>Make their day feel like theirs <ArrowUpRight size={15} /></span></div></Link>
        <Link to="/customize" className="occasion-card occasion-corporate"><div className="occasion-number">03 / A GOOD THING, TOGETHER</div><div className="occasion-symbol"><Flower2 /></div><div className="occasion-bottom"><h3>Gatherings</h3><span>Corporate, conferences & more <ArrowUpRight size={15} /></span></div></Link>
      </div>
    </section>

    <section className="quote-band"><div className="quote-mark">“</div><blockquote>It’s not about adding more.<br /><em>It’s about adding meaning.</em></blockquote><div className="quote-byline"><span /> THE WHITE DROP WAY</div><div className="quote-flower">✳</div></section>

    <section className="testimonial-section section-pad"><div className="testimonial-intro"><span className="eyebrow">A WORD FROM OUR CUSTOMERS</span><h2>Every lovely day<br />has <em>a story.</em></h2><p>We’ll share genuine customer notes here when they’re ready—with permission, and in their own words.</p></div><div className="testimonial-note"><span className="testimonial-flower">✿</span><span className="eyebrow">YOUR STORY, IF YOU’D LIKE TO SHARE</span><p>Tell us what you’re celebrating or how we can make your details feel a little more personal.</p><a className="text-link" href={whatsappUrl('Hi WHITE DROP, I’d love to share a little about my event.')} target="_blank" rel="noreferrer">Say hello on WhatsApp <ArrowUpRight size={15} /></a></div></section>

    <section className="faq-section section-pad"><div className="faq-heading"><span className="eyebrow">A FEW THINGS YOU MIGHT WONDER</span><h2>Good to<br /><em>know.</em></h2><p>Something else on your mind? We’re only a message away.</p><a className="text-link" href={whatsappUrl('Hi WHITE DROP, I have a question.')} target="_blank" rel="noreferrer">Ask us directly <ArrowUpRight size={15} /></a></div><div className="faq-list">{FAQS.map((item, index) => <div className={`faq-item ${faqOpen === index ? 'faq-active' : ''}`} key={item.q}><button type="button" onClick={() => setFaqOpen(faqOpen === index ? -1 : index)} aria-expanded={faqOpen === index}><span><small>0{index + 1}</small>{item.q}</span><ChevronDown size={17} /></button>{faqOpen === index && <p>{item.a}</p>}</div>)}</div></section>

    <section className="final-cta"><div className="final-cta-flower">✿</div><div><span className="eyebrow">YOUR DAY, YOUR DETAILS</span><h2>Let’s make it<br /><em>unforgettable.</em></h2></div><div className="final-cta-action"><p>Tell us what you’re celebrating.<br />We’ll take it from here.</p><a className="button button-light" href={whatsappUrl('Hi WHITE DROP, I’d love to plan personalised bottles for my event.')} target="_blank" rel="noreferrer">Let’s make a little magic <ArrowUpRight size={16} /></a></div></section>
  </div>;
}
