import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import Customize from './pages/Customize.jsx';
import Order from './pages/Order.jsx';
import Gallery from './pages/Gallery.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Admin from './pages/Admin.jsx';
import NotFound from './pages/NotFound.jsx';

function PageMotion({ children }) {
  return <motion.div initial={{ opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .32, ease: 'easeOut' }}>{children}</motion.div>;
}

export default function App() {
  const location = useLocation();
  return <AnimatePresence mode="wait"><Routes location={location} key={location.pathname}>
    <Route element={<Layout />}>
      <Route index element={<PageMotion><Home /></PageMotion>} />
      <Route path="products" element={<PageMotion><Products /></PageMotion>} />
      <Route path="customize" element={<PageMotion><Customize /></PageMotion>} />
      <Route path="order" element={<PageMotion><Order /></PageMotion>} />
      <Route path="gallery" element={<PageMotion><Gallery /></PageMotion>} />
      <Route path="about" element={<PageMotion><About /></PageMotion>} />
      <Route path="contact" element={<PageMotion><Contact /></PageMotion>} />
      <Route path="admin" element={<PageMotion><Admin /></PageMotion>} />
      <Route path="*" element={<PageMotion><NotFound /></PageMotion>} />
    </Route>
  </Routes></AnimatePresence>;
}
