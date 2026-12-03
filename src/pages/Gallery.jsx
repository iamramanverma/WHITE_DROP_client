import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { GALLERY } from '../data.js';
import { usePageMeta } from '../lib/seo.js';

export default function Gallery() {
  usePageMeta('Celebration Gallery | WHITE DROP', 'Explore celebration moments and custom event water bottle inspiration from WHITE DROP.');
  const [active, setActive] = useState(null);
  const close = () => setActive(null);
  useEffect(() => {
    if (active === null) return undefined;
    const previousFocus = document.activeElement;
    const closeButton = document.querySelector('.lightbox-close');
    closeButton?.focus();
    const onKey = (event) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowRight') setActive((value) => (value + 1) % GALLERY.length);
      if (event.key === 'ArrowLeft') setActive((value) => (value - 1 + GALLERY.length) % GALLERY.length);
      if (event.key === 'Tab') {
        const buttons = Array.from(document.querySelectorAll('.lightbox button'));
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); previousFocus?.focus?.(); };
  }, [active]);
  return <div className="page-shell">
    <section className="page-hero gallery-hero"><span className="eyebrow">A LITTLE CELEBRATION INSPIRATION</span><h1>Little glimpses<br /><em>of big feelings.</em></h1><p>Every celebration has its own story. Explore a moodboard of details to spark ideas for yours.</p><span className="gallery-count">AN INSPIRATION MOODBOARD · 01—06</span></section>
    <section className="gallery-section section-pad"><div className="gallery-top"><span className="eyebrow">THE WHITE DROP INSPIRATION BOARD</span><span>Illustrative imagery · Tap any photograph to take a closer look.</span></div><div className="masonry-grid">{GALLERY.map((item, index) => <button type="button" key={item.title} className={`gallery-tile gallery-tile-${index + 1}`} onClick={() => setActive(index)} aria-label={`View ${item.title}`}><img src={item.image} alt={item.alt} loading="lazy" /><span className="gallery-tile-overlay"><span><small>{item.type.toUpperCase()} · INSPIRATION</small><strong>{item.title}</strong></span><ArrowRight size={19} /></span></button>)}</div><div className="gallery-note"><span>✿</span><p>A beautiful day is made of a thousand little things.<br /><strong>Let us be one of them.</strong></p><a href="/customize">Make your own moment <ArrowRight size={15} /></a></div><p className="gallery-disclaimer">These are illustrative stock photographs, not WHITE DROP client-event images. Replace them with approved business photography before launch.</p></section>
    {active !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label={GALLERY[active].title} onClick={close}><button className="lightbox-close icon-btn" type="button" onClick={close} aria-label="Close image"><X size={23} /></button><button className="lightbox-nav lightbox-prev" type="button" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); setActive((active - 1 + GALLERY.length) % GALLERY.length); }}><ArrowLeft size={20} /></button><figure onClick={(event) => event.stopPropagation()}><img src={GALLERY[active].image} alt={GALLERY[active].alt} /><figcaption><span>{GALLERY[active].type.toUpperCase()} · 0{active + 1}</span><strong>{GALLERY[active].title}</strong></figcaption></figure><button className="lightbox-nav lightbox-next" type="button" aria-label="Next image" onClick={(event) => { event.stopPropagation(); setActive((active + 1) % GALLERY.length); }}><ArrowRight size={20} /></button></div>}
  </div>;
}
