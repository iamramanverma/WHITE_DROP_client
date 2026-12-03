export const PHONE = '8441895325';
export const WHATSAPP = '918441895325';
export const AREA = 'Jaipur & Chomu';
export const EVENT_TYPES = ['Wedding', 'Birthday', 'Corporate', 'Conference', 'Other'];

export const PRODUCTS = [
  { id: 'small', name: 'The Little One', size: '200 ml', descriptor: 'A graceful little refreshment', color: 'mint', ideal: 'Welcome drinks · Kids tables · Favors' },
  { id: 'medium', name: 'The Classic', size: '500 ml', descriptor: 'Our most-loved celebration size', color: 'blue', ideal: 'Guest tables · Everyday events' },
  { id: 'large', name: 'The Generous', size: '1 litre', descriptor: 'A little more to share', color: 'sand', ideal: 'Family tables · Long celebrations' },
];

export const GALLERY = [
  { title: 'A garden promise', type: 'Wedding', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85', alt: 'An elegant outdoor wedding reception at dusk' },
  { title: 'Golden hour vows', type: 'Wedding', image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=85', alt: 'A couple celebrating their wedding outdoors' },
  { title: 'The little details', type: 'Celebration', image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85', alt: 'Wedding table styling with flowers and candles' },
  { title: 'A day to remember', type: 'Wedding', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=85', alt: 'A beautifully arranged wedding table' },
  { title: 'Together, always', type: 'Celebration', image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=1000&q=85', alt: 'Wedding guests gathered for a celebration' },
  { title: 'A toast to us', type: 'Wedding', image: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1000&q=85', alt: 'Wedding reception details in warm light' },
];

export const FAQS = [
  { q: 'Can you print our names and wedding date on the bottle?', a: 'Absolutely. Add names, dates, a logo, or a theme. We share a preview for your approval before anything goes to print.' },
  { q: 'How much do bottles cost?', a: 'Pricing depends on bottle size, quantity, label finish, and delivery. Prices are confirmed in your personalised quote—message us and we’ll help.' },
  { q: 'Where do you deliver?', a: 'We currently serve Jaipur and Chomu. Share your venue address and event date so we can confirm delivery availability.' },
  { q: 'How early should I place my order?', a: 'A little notice helps us make every detail just right. Contact us with your date and quantity and we’ll confirm the timeline.' },
  { q: 'Can I see a label preview first?', a: 'Yes. Use our label studio to explore a design, then send it to us. We will confirm the final artwork with you before printing.' },
];

export const whatsappUrl = (message) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
export const formatINR = (amount) => amount == null ? 'Quote on request' : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(amount);
