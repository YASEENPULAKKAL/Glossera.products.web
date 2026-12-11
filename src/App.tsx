import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';

const Home = lazy(() => import('./pages/Home').then((module) => ({ default: module.Home })));
const Products = lazy(() => import('./pages/Products').then((module) => ({ default: module.Products })));
const About = lazy(() => import('./pages/About').then((module) => ({ default: module.About })));
const Contact = lazy(() => import('./pages/Contact').then((module) => ({ default: module.Contact })));
const ProductDetail = lazy(() => import('./pages/ProductDetail').then((module) => ({ default: module.ProductDetail })));

function PageEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'GLOSSERA — Automotive Care',
      '/products': 'Products — GLOSSERA Automotive Care',
      '/about': 'About GLOSSERA — Automotive Care',
      '/contact': 'Contact — GLOSSERA Automotive Care',
    };
    document.title = titles[pathname] || 'Product details — GLOSSERA Automotive Care';
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = pathname === '/products'
      ? 'Explore GLOSSERA car shampoos, automotive cleaning liquids and detailing accessories.'
      : pathname === '/about'
        ? 'Discover the GLOSSERA approach to practical, considered automotive care.'
        : pathname === '/contact'
          ? 'Contact GLOSSERA for product, bulk purchase, dealer and business enquiries.'
          : 'Discover GLOSSERA automotive care: considered car shampoos, cleaning liquids and detailing essentials.';

    if (hash) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }));
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <PageEffects />
      <a className="skip-link" href="#page-content">Skip to content</a>
      <Navbar />
      <Suspense fallback={<main className="page-loading" aria-label="Loading page"><span /></main>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/products" replace />} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  );
}
