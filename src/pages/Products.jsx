import { useState } from 'react';
import { ArrowRight, Check, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import Bottle from '../components/Bottle.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { PRODUCTS, formatINR, whatsappUrl } from '../data.js';
import { useStore } from '../context/Store.jsx';
import { usePageMeta } from '../lib/seo.js';

export default function Products() {
  usePageMeta('Personalised Water Bottle Sizes | WHITE DROP', 'Explore 200 ml, 500 ml, and 1 litre personalised drinking water bottles for weddings and events in Jaipur and Chomu.');
  const { products, addToCart } = useStore();
  const items = products?.length ? products : PRODUCTS;
  const [notice, setNotice] = useState('');
  const add = (id) => { addToCart(id, 1); setNotice('Added to your order. You can add quantities and request a quote anytime.'); window.setTimeout(() => setNotice(''), 3500); };
  return <div className="page-shell">
    <section className="page-hero products-hero"><span className="eyebrow">THE WHITE DROP COLLECTION</span><h1>A size for every<br /><em>kind of gathering.</em></h1><p>Every bottle is an invitation to make the moment a little more personal.</p><span className="page-hero-index">PERSONAL · JAIPUR & CHOMU</span></section>
    <section className="section-pad catalog-section"><SectionHeading eyebrow="THOUGHTFULLY SIZED" title="Meet your bottle" copy="Choose a size to see what suits your celebration. All bottles can be paired with a label made just for you." /><div className="catalog-grid">{items.map((product, index) => <article className={`catalog-card catalog-${product.color || 'mint'}`} key={product.id}><div className="catalog-art"><span className="catalog-number">0{index + 1} / 03</span><Bottle size={product.size} label={['Your day, your way', 'Your names', 'With love, always'][index] || 'Made for you'} tone={product.color} /><span className="catalog-size">{product.size}</span></div><div className="catalog-details"><div className="catalog-title"><div><span className="eyebrow">THE WHITE DROP EDIT</span><h2>{product.name}</h2></div><span className="product-price">{formatINR(product.price)}</span></div><p>{product.descriptor || product.ideal}</p><div className="catalog-spec"><span><Check size={14} /> Custom label included</span><span><Check size={14} /> Delivery in Jaipur & Chomu</span></div><div className="catalog-actions"><button className="button button-dark" type="button" onClick={() => add(product.id)}>Add to order <ArrowRight size={16} /></button><Link className="button button-quiet" to="/customize">Design label</Link></div></div></article>)}</div><div className="price-disclaimer"><Info size={16} /><p><strong>A note on pricing</strong> — Bottle prices are tailored to your quantity, label finish, and delivery details. Request a quote and we’ll confirm an itemised price before you place your order.</p><a href={whatsappUrl('Hi WHITE DROP, could I get an itemised quote for your bottles?')} target="_blank" rel="noreferrer">Ask for a quote <ArrowRight size={14} /></a></div></section>
    <section className="catalog-bottom"><span className="eyebrow">GOOD THINGS IN GOOD COMPANY</span><h2>Planning for a crowd?</h2><p>Bulk orders are always welcome. Tell us your guest count and we’ll help you find the right mix.</p><Link className="button button-outline" to="/order">Plan your order <ArrowRight size={16} /></Link></section>
    {notice && <div className="toast" role="status">{notice}</div>}
  </div>;
}
