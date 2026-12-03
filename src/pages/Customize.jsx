import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Download, Heart, LoaderCircle, RefreshCw, Sparkles } from 'lucide-react';
import Bottle from '../components/Bottle.jsx';
import { api, downloadLabel } from '../lib/api.js';
import { useStore } from '../context/Store.jsx';
import { whatsappUrl } from '../data.js';
import { usePageMeta } from '../lib/seo.js';

const themes = [
  { id: 'mint', name: 'Garden morning', color: '#dcefe5' },
  { id: 'blue', name: 'Blue hour', color: '#dbeaf0' },
  { id: 'sand', name: 'Golden promise', color: '#f1e8d5' },
  { id: 'rose', name: 'Petal & prose', color: '#f2e0dc' },
  { id: 'lilac', name: 'Lavender hush', color: '#e9e2f1' },
];

export default function Customize() {
  usePageMeta('Custom Bottle Label Studio | WHITE DROP', 'Design a personalised drinking water label for your wedding or event. Add names, dates, colours, and a message.');
  const { products, addToCart } = useStore();
  const [names, setNames] = useState('');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');
  const [eventType, setEventType] = useState('Wedding');
  const [tone, setTone] = useState('romantic');
  const [theme, setTheme] = useState(themes[0]);
  const [template, setTemplate] = useState('classic');
  const [logoDataUrl, setLogoDataUrl] = useState('');
  const [logoName, setLogoName] = useState('');
  const [size, setSize] = useState('500 ml');
  const [suggestions, setSuggestions] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState('');
  const previewRef = useRef(null);

  async function generate() {
    setBusy(true); setError(''); setSuggestions([]);
    try { const result = await api('/ai/labels', { method: 'POST', body: { eventType, tone } }); setSuggestions(result.suggestions || []); }
    catch (err) { setError(err.message || 'Suggestions are unavailable at the moment. Please try again.'); }
    finally { setBusy(false); }
  }
  async function savePreview() {
    if (!previewRef.current) return;
    try { await downloadLabel(previewRef.current, 'white-drop-label.png'); setSaved('Your label preview has been downloaded.'); }
    catch { setError('Couldn’t download the preview. Please try again or take a screenshot.'); }
    window.setTimeout(() => setSaved(''), 3500);
  }
  function uploadLogo(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setError('');
    if (!['image/png', 'image/jpeg'].includes(file.type)) { setError('Please choose a PNG or JPEG logo image.'); event.target.value = ''; return; }
    if (file.size > 60 * 1024) { setError('Please choose a logo under 60 KB so it stays clear on the label.'); event.target.value = ''; return; }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') { setError('We couldn’t read that logo. Please try another file.'); return; }
      setLogoDataUrl(reader.result); setLogoName(file.name.slice(0, 100));
    };
    reader.onerror = () => setError('We couldn’t read that logo. Please try another file.');
    reader.readAsDataURL(file);
  }
  return <div className="page-shell">
    <section className="studio-hero"><div><span className="eyebrow">THE WHITE DROP LABEL STUDIO</span><h1>Made just<br /><em>for this moment.</em></h1><p>Your names. Your date. A line only you could write. See your idea come to life.</p><div className="studio-hero-note"><Heart size={15} /> Nothing is printed until you’ve approved it.</div></div><div className="studio-hero-art"><div className="studio-art-circle" /><Bottle size="500 ml" label="Made for you" tone="rose" /><span className="studio-art-caption">A SMALL THING.<br />A VERY YOU THING.</span></div></section>
    <section className="studio-workspace">
      <div className="studio-controls">
        <div className="studio-step"><span>01</span><div><small>YOUR LITTLE STORY</small><h2>Start with the details.</h2></div></div>
        <label className="field-label">Names, or a short title<input value={names} maxLength={40} onChange={(e) => setNames(e.target.value)} placeholder="e.g. Your names" /></label>
        <label className="field-label">Your date<input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <label className="field-label">A little message <span className="optional-label">OPTIONAL</span><input value={message} maxLength={50} onChange={(e) => setMessage(e.target.value)} placeholder="e.g. A day to remember" /></label>
        <label className="field-label logo-upload">Your logo <span className="optional-label">PNG OR JPEG · UP TO 60 KB</span><input type="file" accept="image/png,image/jpeg" onChange={uploadLogo} /><span className="logo-file-name">{logoName || 'Optional — add a small logo or monogram.'}</span></label>
        <div className="studio-divider" />
        <div className="studio-step"><span>02</span><div><small>SET THE SCENE</small><h2>Choose your feeling.</h2></div></div>
        <label className="field-label">Celebration<select value={eventType} onChange={(e) => setEventType(e.target.value)}><option>Wedding</option><option>Birthday</option><option>Corporate</option><option>Conference</option><option>Other</option></select></label>
        <div className="field-label">A colour to remember<span className="color-options">{themes.map((item) => <button type="button" key={item.id} className={`color-choice ${theme.id === item.id ? 'selected' : ''}`} style={{ '--swatch': item.color }} aria-label={item.name} title={item.name} onClick={() => setTheme(item)} />)}</span><span className="selected-theme">{theme.name}</span></div>
        <div className="field-label template-picker">Choose a label style<span className="template-options">{[['classic', 'The classic'], ['botanical', 'Garden'], ['minimal', 'Modern']].map(([value, name]) => <button key={value} type="button" className={template === value ? 'template-active' : ''} onClick={() => setTemplate(value)}>{name}</button>)}</span></div>
        <label className="field-label">Bottle size<select value={size} onChange={(e) => setSize(e.target.value)}>{products.map((product) => <option value={product.size} key={product.id}>{product.name} · {product.size}</option>)}</select></label>
        <div className="studio-divider" />
        <div className="studio-step"><span>03</span><div><small>A LITTLE HELP FROM AI</small><h2>Find the right words.</h2></div></div>
        <div className="tone-picker"><span className="field-label">Pick a tone</span>{['romantic', 'funny', 'traditional', 'corporate'].map((value) => <button key={value} type="button" className={tone === value ? 'tone-active' : ''} onClick={() => setTone(value)}>{value}</button>)}</div>
        <button className="button button-dark generate-button" type="button" disabled={busy} onClick={generate}>{busy ? <LoaderCircle className="spin" size={16} /> : <Sparkles size={16} />}{busy ? 'Finding a little inspiration…' : 'Suggest label messages'}</button>
        {error && <p className="form-error" role="alert">{error}</p>}
        {suggestions.length > 0 && <div className="suggestion-list"><strong>A few ideas for your label</strong>{suggestions.map((item) => <button type="button" key={item} onClick={() => setMessage(item)}>{item}<ArrowRight size={14} /></button>)}</div>}
      </div>
      <div className="studio-preview-column"><div className="preview-top"><span className="eyebrow">YOUR LIVE PREVIEW</span><span className="preview-live"><i /> UPDATING AS YOU GO</span></div><div className="label-preview-stage"><div className="preview-sun" /><div className="preview-flower flower-a">✿</div><div className="preview-flower flower-b">✳</div><div ref={previewRef} className="preview-export"><Bottle size={size} label="A little joy" names={names} date={date} message={message} tone={theme.id} template={template} logoDataUrl={logoDataUrl} /></div><span className="preview-caption">{theme.name.toUpperCase()} · YOUR LABEL PREVIEW</span></div><div className="preview-nameplate"><div><span className="eyebrow">A LITTLE LOOK AT YOUR DAY</span><h3>{names || 'Your names here'}{date && <span> · {new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>}</h3><p>{message || 'Your message will find its way here.'}</p></div><button className="icon-btn" type="button" aria-label="Reset preview" onClick={() => { setNames(''); setDate(''); setMessage(''); setLogoDataUrl(''); setLogoName(''); }}><RefreshCw size={17} /></button></div><div className="preview-actions"><button className="button button-outline" type="button" onClick={savePreview}><Download size={16} /> Download preview</button><button className="button button-dark" type="button" onClick={() => { const product = products.find((item) => item.size === size); if (product) addToCart(product.id, 1, { names, date, message, tone: theme.id, template, logoName, logoDataUrl }); setSaved('Added to your order — your label details will be shared with our team.'); window.setTimeout(() => setSaved(''), 4000); }}>Add to your order <ArrowRight size={16} /></button></div>{saved && <p className="form-success" role="status">{saved}</p>}<a className="studio-review-link" href={whatsappUrl(`Hi WHITE DROP, I’ve designed a label for ${names || 'my event'}${date ? ` on ${date}` : ''}. Could you help me with a quote?`)} target="_blank" rel="noreferrer"><ArrowLeft size={14} /> Have a real person review your design <ArrowRight size={14} /></a></div>
    </section>
  </div>;
}
