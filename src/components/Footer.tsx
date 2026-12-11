import { ArrowUpRight, Instagram, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { businessConfig } from '../config';
import { BrandMark } from './BrandMark';

export function Footer() {
  const socialItems = [
    { label: 'Instagram', href: businessConfig.social.instagram, icon: <Instagram size={16} /> },
    { label: 'Facebook', href: businessConfig.social.facebook },
    { label: 'YouTube', href: businessConfig.social.youtube, icon: <Youtube size={16} /> },
  ];
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <BrandMark linked={false} />
          <p>BRING BACK<br />THE GLOSS.</p>
        </div>
        <div className="footer-col">
          <span className="eyebrow">Explore</span>
          <Link to="/">Home</Link><Link to="/products">Products</Link><Link to="/about">About us</Link><Link to="/contact">Contact</Link>
        </div>
        <div className="footer-col">
          <span className="eyebrow">Collections</span>
          <Link to="/products?category=Shampoo">Car wash shampoo</Link>
          <Link to="/products?category=Tyre%20care">Tyre cleaner</Link>
          <Link to="/products?category=Glass%20care">Glass cleaner</Link>
          <Link to="/products?category=Interior%20care">Dashboard cleaner</Link>
          <Link to="/products?category=Accessories">Accessories</Link>
        </div>
        <div className="footer-col">
          <span className="eyebrow">Follow along</span>
          {socialItems.map(({ label, href, icon }) => href ? (
            <a key={label} href={href} target="_blank" rel="noreferrer">{label}{icon || <ArrowUpRight size={14} />}</a>
          ) : <span className="footer-unavailable" key={label}>{label} <small>Coming soon</small></span>)}
          <Link to="/contact" className="footer-contact">Talk to our team <ArrowUpRight size={14} /></Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} GLOSSERA Automotive Care</span>
        <span className="footer-note">Product details are subject to confirmation. Always follow the product label.</span>
        <Link to="/contact#privacy">Privacy & terms</Link>
      </div>
    </footer>
  );
}
