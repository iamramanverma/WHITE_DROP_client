import { useEffect, useState } from 'react';
import { ArrowRight, Check, CircleDollarSign, LoaderCircle, LogOut, Package, RefreshCw, ShieldCheck, Users } from 'lucide-react';
import { api } from '../lib/api.js';
import { formatINR } from '../data.js';
import { useStore } from '../context/Store.jsx';
import { usePageMeta } from '../lib/seo.js';

const STATUSES = ['new', 'confirmed', 'in_production', 'ready', 'delivered', 'cancelled'];

export default function Admin() {
  usePageMeta('Admin Dashboard | WHITE DROP', 'Private WHITE DROP order management dashboard.', true);
  const { products, setProducts, setBulkDiscounts } = useStore();
  const [token, setToken] = useState(() => localStorage.getItem('wd_admin_token') || '');
  const [password, setPassword] = useState('');
  const [tab, setTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [productPrices, setProductPrices] = useState({});
  const [productEdits, setProductEdits] = useState({});
  const [bulkRules, setBulkRules] = useState([{ quantity: 0, percent: 0 }, { quantity: 0, percent: 0 }]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function load() {
    setBusy(true); setError('');
    try {
      const [orderData, inquiryData, productData, settingsData] = await Promise.all([api('/admin/orders'), api('/admin/inquiries'), api('/admin/products'), api('/admin/settings')]);
      setOrders(orderData.orders); setInquiries(inquiryData.inquiries);
      setProducts(productData.products); setProductPrices(Object.fromEntries(productData.products.map((item) => [item.id, item.price ?? ''])));
      setProductEdits(Object.fromEntries(productData.products.map((item) => [item.id, { name: item.name, size: item.size, descriptor: item.descriptor, ideal: item.ideal }])));
      setBulkDiscounts(settingsData.bulkDiscounts);
      setBulkRules([0, 1].map((index) => settingsData.bulkDiscounts[index] || { quantity: 0, percent: 0 }));
    } catch (err) {
      if (err.message.includes('token') || err.message.includes('authorized') || err.message.includes('credentials') || err.message.includes('access required') || err.message.includes('session expired')) logout();
      else setError(err.message || 'Could not load dashboard data.');
    } finally { setBusy(false); }
  }
  useEffect(() => { if (token) load(); }, [token]);
  function logout() { localStorage.removeItem('wd_admin_token'); setToken(''); setOrders([]); setInquiries([]); }

  async function login(event) {
    event.preventDefault(); setBusy(true); setError('');
    try { const result = await api('/admin/login', { method: 'POST', body: { password } }); localStorage.setItem('wd_admin_token', result.token); setToken(result.token); setPassword(''); }
    catch (err) { setError(err.message || 'Sign in failed.'); }
    finally { setBusy(false); }
  }
  async function updateStatus(order, status) {
    try { await api(`/admin/orders/${encodeURIComponent(order.id)}`, { method: 'PATCH', body: { status } }); setOrders((items) => items.map((item) => item.id === order.id ? { ...item, status } : item)); }
    catch (err) { setError(err.message || 'Could not update this order.'); }
  }
  async function savePrices(event) {
    event.preventDefault(); setBusy(true); setError(''); setNotice('');
    try {
      const { products: next } = await api('/admin/products', { method: 'PATCH', body: { products: products.map((product) => ({ id: product.id, ...productEdits[product.id], price: productPrices[product.id] === '' ? null : Number(productPrices[product.id]) })) } });
      setProducts(next); setProductPrices(Object.fromEntries(next.map((item) => [item.id, item.price ?? '']))); setNotice('Product catalogue saved.');
      setProductEdits(Object.fromEntries(next.map((item) => [item.id, { name: item.name, size: item.size, descriptor: item.descriptor, ideal: item.ideal }])));
    } catch (err) { setError(err.message || 'Could not save product prices.'); }
    finally { setBusy(false); }
  }
  async function saveDiscounts(event) {
    event.preventDefault(); setBusy(true); setError(''); setNotice('');
    try {
      const { bulkDiscounts } = await api('/admin/settings', { method: 'PATCH', body: { discounts: bulkRules.map((tier) => ({ quantity: Number(tier.quantity), percent: Number(tier.percent) })) } });
      setBulkDiscounts(bulkDiscounts); setNotice('Bulk discount settings saved.');
    } catch (err) { setError(err.message || 'Could not save bulk discounts.'); }
    finally { setBusy(false); }
  }

  if (!token) return <div className="admin-login-wrap"><div className="admin-login-card"><div className="admin-shield"><ShieldCheck size={25} /></div><span className="eyebrow">WHITE DROP · PRIVATE</span><h1>Welcome<br /><em>behind the scenes.</em></h1><p>Sign in to manage incoming orders, enquiries, and product pricing.</p><form onSubmit={login}><label className="field-label">Admin password<input required type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-dark" type="submit" disabled={busy}>{busy ? <LoaderCircle size={16} className="spin" /> : <ShieldCheck size={16} />}{busy ? 'Signing in…' : 'Sign in securely'}<ArrowRight size={15} /></button></form><small>Access is configured by the site administrator.</small></div></div>;

  return <div className="admin-page"><div className="admin-header"><div><span className="eyebrow">WHITE DROP · DASHBOARD</span><h1>A little overview.</h1><p>Keep an eye on the details. Keep the day feeling lovely.</p></div><div className="admin-header-actions"><button className="button button-outline" type="button" onClick={load} disabled={busy}><RefreshCw size={15} /> Refresh</button><button className="icon-btn" type="button" onClick={logout} aria-label="Sign out"><LogOut size={17} /></button></div></div>
    {error && <p className="form-error" role="alert">{error}</p>}{notice && <p className="form-success" role="status">{notice}</p>}
    <div className="admin-stats"><div><span><Package size={17} /> ORDER REQUESTS</span><strong>{orders.length}</strong><small>Recent 500</small></div><div><span><Users size={17} /> INQUIRIES</span><strong>{inquiries.length}</strong><small>Recent 500</small></div><div><span><CircleDollarSign size={17} /> PRODUCT PRICES</span><strong>{products.filter((item) => item.price != null).length}<i> / {products.length}</i></strong><small>Set a price to display it</small></div></div>
    <div className="admin-tabs" aria-label="Dashboard sections"><button type="button" aria-pressed={tab === 'orders'} className={tab === 'orders' ? 'admin-tab-active' : ''} onClick={() => setTab('orders')}>Orders <span>{orders.length}</span></button><button type="button" aria-pressed={tab === 'inquiries'} className={tab === 'inquiries' ? 'admin-tab-active' : ''} onClick={() => setTab('inquiries')}>Inquiries <span>{inquiries.length}</span></button><button type="button" aria-pressed={tab === 'products'} className={tab === 'products' ? 'admin-tab-active' : ''} onClick={() => setTab('products')}>Products</button></div>
    {busy && <div className="admin-loading"><LoaderCircle className="spin" size={18} /> Refreshing your dashboard…</div>}
    {tab === 'orders' && <section className="admin-list">{orders.length ? orders.map((order) => <article className="admin-record" key={order.id}><div className="record-top"><div><span className="record-id">{order.id}</span><h3>{order.name} <small>· {order.event_type}</small></h3></div><select aria-label={`Order status for ${order.name}`} value={order.status} onChange={(e) => updateStatus(order, e.target.value)}>{STATUSES.map((status) => <option key={status} value={status}>{status.replaceAll('_', ' ')}</option>)}</select></div><div className="record-details"><span>{order.phone}</span>{order.event_date && <span>{order.event_date}</span>}{order.guest_count && <span>{Number(order.guest_count).toLocaleString('en-IN')} guests</span>}{order.address && <span>{order.address}</span>}</div><div className="record-items">{(order.items || []).map((item) => <span key={item.productId}>{item.quantity} × {item.size || item.productId}{item.lineTotal != null ? ` · ${formatINR(item.lineTotal)}` : ''}</span>)}</div>{(order.items || []).filter((item) => item.customLabel).map((item) => <div className="admin-label-preview" key={`label-${item.productId}`}><div><strong>Custom label · {item.size}</strong><p>{[item.customLabel.names, item.customLabel.date, item.customLabel.message, item.customLabel.template].filter(Boolean).join(' · ')}</p>{item.customLabel.logoName && <small>Logo file: {item.customLabel.logoName}</small>}</div>{item.customLabel.logoDataUrl && <img src={item.customLabel.logoDataUrl} alt={`Uploaded logo for ${item.size} bottle label`} />}</div>)}{order.subtotal != null && <p className="record-message">Price snapshot: {formatINR(order.subtotal)}{order.discount_percent ? ` · ${order.discount_percent}% eligible discount` : ''}</p>}{order.notes && <p className="record-message">{order.notes}</p>}<small className="record-time">{new Date(order.created_at).toLocaleString('en-IN')}</small></article>) : <div className="admin-empty">No order requests just yet. They’ll show up here.</div>}</section>}
    {tab === 'inquiries' && <section className="admin-list">{inquiries.length ? inquiries.map((item) => <article className="admin-record" key={item.id}><div className="record-top"><div><span className="record-id">{item.id}</span><h3>{item.name} <small>· {item.event_type}</small></h3></div><a className="text-link" href={`tel:${item.phone}`}>{item.phone} <ArrowRight size={14} /></a></div><div className="record-details">{item.email && <span>{item.email}</span>}{item.event_date && <span>{item.event_date}</span>}</div><p className="record-message">{item.message}</p><small className="record-time">{new Date(item.created_at).toLocaleString('en-IN')}</small></article>) : <div className="admin-empty">No enquiries just yet. They’ll show up here.</div>}</section>}
    {tab === 'products' && <div className="admin-product-settings"><form className="admin-products" onSubmit={savePrices}><div className="admin-product-intro"><h2>Make the collection yours.</h2><p>Edit the three bottle listings and their prices. Leave a price blank to show “Quote on request”.</p></div>{products.map((product) => <div className="admin-product-edit" key={product.id}><div className="admin-product-edit-heading"><strong>{product.id.toUpperCase()}</strong><span>PRODUCT LISTING</span></div><div className="admin-product-fields"><label className="field-label">Product name<input maxLength="80" required value={productEdits[product.id]?.name ?? ''} onChange={(e) => setProductEdits({ ...productEdits, [product.id]: { ...productEdits[product.id], name: e.target.value } })} /></label><label className="field-label">Bottle size<input maxLength="20" required value={productEdits[product.id]?.size ?? ''} onChange={(e) => setProductEdits({ ...productEdits, [product.id]: { ...productEdits[product.id], size: e.target.value } })} /></label><label className="field-label field-full">Description<input maxLength="180" required value={productEdits[product.id]?.descriptor ?? ''} onChange={(e) => setProductEdits({ ...productEdits, [product.id]: { ...productEdits[product.id], descriptor: e.target.value } })} /></label><label className="field-label field-full">Suggested use<input maxLength="180" required value={productEdits[product.id]?.ideal ?? ''} onChange={(e) => setProductEdits({ ...productEdits, [product.id]: { ...productEdits[product.id], ideal: e.target.value } })} /></label><label className="field-label field-full">Price per bottle <span className="optional-label">INR · OPTIONAL</span><div className="price-input-wrap"><span>₹</span><input aria-label={`Price per bottle for ${product.name}`} type="number" min="0" step="0.01" value={productPrices[product.id] ?? ''} onChange={(e) => setProductPrices({ ...productPrices, [product.id]: e.target.value })} placeholder="Leave blank for quote on request" /></div></label></div></div>)}<button className="button button-dark" type="submit" disabled={busy}>{busy ? <LoaderCircle size={15} className="spin" /> : <Check size={15} />} Save product catalogue <ArrowRight size={15} /></button></form>
      <form className="admin-products discount-settings" onSubmit={saveDiscounts}><div className="admin-product-intro"><h2>Set your bulk savings.</h2><p>Optional. Enter 0 for both fields to leave a tier disabled. These confirmed rates appear in order estimates and AI answers.</p></div>{bulkRules.map((rule, index) => <div className="discount-edit-row" key={index}><span className="discount-tier-label">TIER 0{index + 1}</span><label className="field-label">Minimum bottle quantity<input type="number" min="0" max="1000000" step="1" value={rule.quantity} onChange={(e) => setBulkRules((items) => items.map((item, position) => position === index ? { ...item, quantity: e.target.value } : item))} /></label><label className="field-label">Discount percent<input type="number" min="0" max="50" step="0.1" value={rule.percent} onChange={(e) => setBulkRules((items) => items.map((item, position) => position === index ? { ...item, percent: e.target.value } : item))} /></label></div>)}<button className="button button-dark" type="submit" disabled={busy}>{busy ? <LoaderCircle size={15} className="spin" /> : <Check size={15} />} Save bulk savings <ArrowRight size={15} /></button></form></div>}
  </div>;
}
