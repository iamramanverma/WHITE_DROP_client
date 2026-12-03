import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '../lib/seo.js';

export default function NotFound() {
  usePageMeta('Page Not Found | WHITE DROP', 'We could not find that page.', true);
  return <section className="not-found"><span className="eyebrow">A LITTLE DETOUR</span><h1>Nothing here<br /><em>but a fresh start.</em></h1><p>We couldn’t find that page, but we can help you find your way back.</p><Link className="button button-dark" to="/"><ArrowLeft size={15} /> Back to the beginning</Link></section>;
}
