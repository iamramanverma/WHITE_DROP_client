import { useMemo, useState } from 'react';
import { ArrowRight, Check, CircleHelp, LoaderCircle, Minus, Plus, Sparkles, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading.jsx';
import { api } from '../lib/api.js';
import { AREA, EVENT_TYPES, formatINR, whatsappUrl } from '../data.js';
import { useStore } from '../context/Store.jsx';
import { usePageMeta } from '../lib/seo.js';

const discountFor = (quantity, rules) => rules.filter((tier) => quantity >= tier.quantity).reduce((highest, tier) => Math.max(highest, tier.percent), 0);

export default function Order() {
  usePageMeta('Request an Event Water Quote | WHITE DROP', 'Build your personalised water bottle order and request an itemised quote for your event.');
  const { products, bulkDiscounts, cart, addToCart, updateQuantity, clearCart } = useStore();
  const [form, setForm] = useState({ name: '', phone: '', email: '', eventType: 'Wedding', eventDate: '', guests: '', address: '', notes: '' });
  const [calculator, setCalculator] = useState({ guests: '', eventType: 'Wedding', duration: '4', season: 'Mild' });
  const [suggestion, setSuggestion] = useState(null);
  const [quote, setQuote] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [loadingQuote, setLoadingQuote] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const rows = useMemo(() => cart.map((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    return product ? { ...item, product } : null;
  }).filter(Boolean), [cart, products]);
  const quantity = rows.reduce((sum, item) => sum + item.quantity, 0);
  const discount = discountFor(quantity, bulkDiscounts);
  const subtotal = rows.length > 0 && rows.every((item) => item.product.price != null && Number.isFinite(Number(item.product.price)))
    ? rows.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0) : null;

  async function getSuggestion(event) {
    event.preventDefault(); setLoadingAI(true); setError(''); setSuggestion(null);
    try { setSuggestion(await api('/ai/quantity', { method: 'POST', body: { ...calculator, guests: Number(calculator.guests), duration: Number(calculator.duration) } })); }
    catch (err) { setError(err.message || 'The calculator is unavailable. Please try again.'); }
    finally { setLoadingAI(false); }
  }
  function applySuggestion() {
    if (!suggestion?.quantities) return;
    for (const [id, count] of Object.entries(suggestion.quantities)) if (count > 0) addToCart(id, count);
    setSuccess('Suggested quantities added to your order.');
    window.setTimeout(() => setSuccess(''), 3500);
  }
  async function placeOrder(event) {
    event.preventDefault(); setError(''); setSuccess('');
    if (!rows.length) { setError('Add at least one bottle size to continue.'); return; }
    setSubmitting(true);
    const payload = {
      ...form,
      guestCount: form.guests ? Number(form.guests) : null,
      items: rows.map(({ productId, quantity: count, customLabel }) => ({ productId, quantity: count, ...(customLabel ? { customLabel } : {}) })),
      subtotal, discountPercent: discount,
      message: `Order request from ${form.name}`,
    };
    try {
      const { orderId } = await api('/orders', { method: 'POST', body: payload });
      setSuccess(`Your request ${orderId ? `(${orderId}) ` : ''}is with us. We’ll confirm pricing and delivery shortly.`);
      clearCart();
    } catch (err) { setError(err.message || 'Your request could not be sent. Please try again or use WhatsApp.'); }
    finally { setSubmitting(false); }
  }
  async function generateQuote() {
    setError(''); setQuote(null);
    if (!form.name.trim()) { setError('Add your name first so we can personalise your quote.'); return; }
    if (!rows.length) { setError('Add at least one bottle size to get a quote.'); return; }
    setLoadingQuote(true);
    try {
      setQuote(await api('/ai/quote', { method: 'POST', body: { name: form.name, eventType: form.eventType, eventDate: form.eventDate || null, items: rows.map(({ productId, quantity: count, customLabel }) => ({ productId, quantity: count, ...(customLabel ? { customLabel } : {}) })) } }));
    } catch (err) { setError(err.message || 'We could not prepare the quote just now. Please try again.'); }
    finally { setLoadingQuote(false); }
  }

  const whatsappMessage = `Hi WHITE DROP, I’d like a quote for a ${form.eventType.toLowerCase()}${form.eventDate ? ` on ${form.eventDate}` : ''}. My event is for ${form.guests || '—'} guests. ${rows.length ? `I’m interested in: ${rows.map((row) => `${row.quantity} × ${row.product.size}${row.customLabel ? ` (label: ${row.customLabel.names || row.customLabel.message || 'custom'}${row.customLabel.logoName ? ', logo to follow on WhatsApp' : ''})` : ''}`).join(', ')}.` : ''} Please confirm pricing and delivery to ${form.address || 'my venue'}.`;
  return <div className="page-shell">
    <section className="page-hero order-hero"><span className="eyebrow">A THOUGHTFUL ORDER STARTS HERE</span><h1>Your day,<br /><em>in good hands.</em></h1><p>Add your bottle sizes and a few details. We’ll come back with a clear, personalised quote—no surprises.</p></section>
    <section className="order-section section-pad">
      <div className="order-main"><SectionHeading eyebrow="01 / YOUR BOTTLES" title="A little something for everyone." copy="Choose bottle sizes and quantities. Your final price will be confirmed in your quote." />
        <div className="cart-list">{rows.length ? rows.map((row) => <article className="cart-row" key={row.productId}><div className={`cart-thumb thumb-${row.product.color}`}><span>{row.product.size}</span></div><div className="cart-item-details"><h3>{row.product.name}</h3><span>{row.product.size} · {formatINR(row.product.price)} each</span>{row.customLabel && <small className="cart-label-details">Label: {[row.customLabel.names, row.customLabel.date, row.customLabel.message].filter(Boolean).join(' · ') || 'Custom'}{row.customLabel.logoName ? ' · Logo attached' : ''}</small>}</div><div className="quantity-stepper"><button type="button" aria-label={`Remove one ${row.product.name}`} onClick={() => updateQuantity(row.productId, row.quantity - 1)}><Minus size={14} /></button><label className="sr-only" htmlFor={`qty-${row.productId}`}>Quantity for {row.product.name}</label><input id={`qty-${row.productId}`} type="number" min="0" max="100000" value={row.quantity} onChange={(e) => updateQuantity(row.productId, Number(e.target.value))} /><button type="button" aria-label={`Add one ${row.product.name}`} onClick={() => updateQuantity(row.productId, row.quantity + 1)}><Plus size={14} /></button></div><button className="icon-btn delete-item" type="button" aria-label={`Remove ${row.product.name}`} onClick={() => updateQuantity(row.productId, 0)}><Trash2 size={16} /></button></article>) : <div className="empty-cart"><div className="empty-cart-icon">✿</div><h3>Your order is a blank canvas.</h3><p>Choose bottle sizes and make them your own.</p><Link className="button button-outline" to="/products">Explore the collection <ArrowRight size={15} /></Link></div>}</div>
        <Link to="/products" className="add-more-link"><Plus size={15} /> Add another size</Link>
        <form className="event-form" onSubmit={placeOrder}><div className="form-section-title"><span>02</span><div><h2>Tell us about your day.</h2><p>We’ll use these details to create a quote that fits.</p></div></div>
          <div className="form-grid"><label className="field-label">Your name<input required value={form.name} maxLength={100} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="What should we call you?" /></label><label className="field-label">Phone number<input required type="tel" value={form.phone} maxLength={20} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 00000 00000" /></label><label className="field-label">Email <span className="optional-label">OPTIONAL</span><input type="email" value={form.email} maxLength={200} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label><label className="field-label">What are you celebrating?<select value={form.eventType} onChange={(e) => setForm({ ...form, eventType: e.target.value })}>{EVENT_TYPES.map((type) => <option key={type}>{type}</option>)}</select></label><label className="field-label">Event date<input type="date" value={form.eventDate} onChange={(e) => setForm({ ...form, eventDate: e.target.value })} /></label><label className="field-label">Approx. guest count<input type="number" min="1" max="100000" value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} placeholder="e.g. 250" /></label><label className="field-label field-full">Venue / delivery address<input value={form.address} maxLength={400} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Venue name, area, city" /></label><label className="field-label field-full">Anything else we should know? <span className="optional-label">OPTIONAL</span><textarea rows="3" maxLength={1000} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Label ideas, delivery notes, or a question…" /></label></div>
          {error && <p className="form-error" role="alert">{error}</p>}{success && <p className="form-success" role="status">{success}</p>}
          <div className="submit-actions"><button className="button button-dark" type="submit" disabled={submitting}>{submitting ? <LoaderCircle size={16} className="spin" /> : <Check size={16} />}{submitting ? 'Sending your request…' : 'Request a free quote'}<ArrowRight size={16} /></button><a className="button button-whatsapp" href={whatsappUrl(whatsappMessage)} target="_blank" rel="noreferrer">Or send by WhatsApp <ArrowRight size={15} /></a></div><p className="privacy-note">Your details are only used to respond to this request.</p>
        </form>
      </div>
      <aside className="order-aside">            <div className="summary-card"><span className="eyebrow">YOUR ORDER SO FAR</span><h3>Just the right<br /><em>amount of lovely.</em></h3><div className="summary-lines"><div><span>Bottles</span><strong>{quantity.toLocaleString('en-IN')}</strong></div><div><span>Estimated subtotal</span><strong>{formatINR(subtotal)}</strong></div><div><span>Bulk discount</span><strong>{discount ? `${discount}% eligible` : 'To be confirmed'}</strong></div><div className="summary-total"><span>Estimated total</span><strong>{subtotal == null ? 'Confirmed in quote' : formatINR(subtotal * (1 - discount / 100))}</strong></div></div><p className="summary-fine">Any bulk savings are confirmed in your itemised quote. Final prices depend on your selected product and order details.</p><button className="text-link quote-generate-link" type="button" onClick={generateQuote} disabled={loadingQuote}>{loadingQuote ? <LoaderCircle size={14} className="spin" /> : <Sparkles size={14} />}{loadingQuote ? 'Putting a quote together…' : 'Generate a friendly quote'} <ArrowRight size={14} /></button>
        {quote && <div className="quote-result"><span className="eyebrow">{quote.aiGenerated ? 'YOUR AI-WRITTEN QUOTE' : 'YOUR ITEMISED QUOTE SUMMARY'}</span><p>{quote.summary}</p><a className="button button-whatsapp" href={whatsappUrl(quote.summary)} target="_blank" rel="noreferrer">Send this quote on WhatsApp <ArrowRight size={14} /></a>{quote.businessEmail && <a className="button button-outline quote-email" href={`mailto:${encodeURIComponent(quote.businessEmail)}?subject=${encodeURIComponent(`WHITE DROP quote · ${form.eventType}`)}&body=${encodeURIComponent(quote.summary)}`}>Send this quote by email <ArrowRight size={14} /></a>}</div>}</div>
        <form className="calculator-card" onSubmit={getSuggestion}><span className="eyebrow"><Sparkles size={13} /> A LITTLE HELP FROM AI</span><h3>How many bottles<br />should I order?</h3><p>Get a starting point for your guest count. We’ll help you fine-tune it.</p><label className="field-label">Number of guests<input required type="number" min="1" max="100000" value={calculator.guests} onChange={(e) => setCalculator({ ...calculator, guests: e.target.value })} placeholder="e.g. 300" /></label><div className="form-grid calculator-grid"><label className="field-label">Occasion<select value={calculator.eventType} onChange={(e) => setCalculator({ ...calculator, eventType: e.target.value })}>{EVENT_TYPES.map((type) => <option key={type}>{type}</option>)}</select></label><label className="field-label">Hours<select value={calculator.duration} onChange={(e) => setCalculator({ ...calculator, duration: e.target.value })}>{['2', '4', '6', '8', '10'].map((hours) => <option key={hours} value={hours}>{hours} hours</option>)}</select></label><label className="field-label field-full">Season<select value={calculator.season} onChange={(e) => setCalculator({ ...calculator, season: e.target.value })}><option>Mild</option><option>Warm</option><option>Hot</option></select></label></div><button className="button button-outline calculator-submit" type="submit" disabled={loadingAI}>{loadingAI ? <LoaderCircle className="spin" size={15} /> : <Sparkles size={15} />}{loadingAI ? 'Thinking it through…' : 'Calculate a starting point'}</button>
          {suggestion && <div className="quantity-result"><strong>A thoughtful starting point</strong><p>{suggestion.explanation}</p>{Object.entries(suggestion.quantities || {}).map(([id, count]) => { const product = products.find((entry) => entry.id === id); return product && <span key={id}>{product.size} <b>{Number(count).toLocaleString('en-IN')}</b></span>; })}<button type="button" className="text-link" onClick={applySuggestion}>Add suggestions to my order <ArrowRight size={14} /></button><small>Planning estimate only. Your guests, venue, and service style may change what works best.</small></div>}
        </form>
        <div className="delivery-card"><CircleHelp size={18} /><div><strong>Good to know</strong><p>We deliver in {AREA}. We’ll confirm venue access, delivery date, final pricing, and label artwork with you before anything is final.</p><Link to="/contact">Ask us a question <ArrowRight size={14} /></Link></div></div>
      </aside>
    </section>
  </div>;
}
