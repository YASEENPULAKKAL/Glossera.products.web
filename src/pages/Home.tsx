import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, MoveUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatedSection } from '../components/AnimatedSection';
import { ProductCard } from '../components/ProductCard';
import { accessoryProducts, liquidProducts } from '../data/products';
import { sceneUrl } from '../data/media';

const heroFrames = [
  {
    image: 'wash',
    label: 'THE WASH',
    note: 'A clean start, made considered.',
    position: 'center 53%',
  },
  {
    image: 'detail',
    label: 'THE DETAIL',
    note: 'Care in every small movement.',
    position: 'center 54%',
  },
  {
    image: 'reveal',
    label: 'THE REVEAL',
    note: 'Bring back the gloss.',
    position: 'center 58%',
  },
];

export function Home() {
  const [frame, setFrame] = useState(0);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => setFrame((value) => (value + 1) % heroFrames.length), 5200);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <main id="page-content">
      <section className="hero">
        <div className="hero-visual" aria-label="A changing cinematic scene sequence of automotive care">
          <AnimatePresence mode="sync">
            <motion.div
              key={frame}
              className="hero-frame"
              style={{ backgroundImage: `url("${sceneUrl(heroFrames[frame].image)}")`, backgroundPosition: heroFrames[frame].position }}
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.035 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 1.25, ease: 'easeOut' }}
            />
          </AnimatePresence>
          <div className="hero-shade" />
          <div className="hero-topline"><span>CAR CARE, CONSIDERED</span><span>01 — 03</span></div>
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span className="status-dot" /> AUTOMOTIVE CARE, REFINED</p>
            <h1>BRING BACK<br />THE <em>GLOSS.</em></h1>
            <p className="hero-description">Professional-inspired automotive care products designed to keep your vehicle clean, protected and looking its best.</p>
            <div className="hero-actions">
              <Link to="/products" className="button">Explore products <ArrowUpRight size={17} /></Link>
              <Link to="/about" className="button button-quiet">Discover GLOSSERA <ArrowRight size={16} /></Link>
            </div>
          </div>
          <div className="hero-bottom">
            <div className="hero-frame-caption"><span>{heroFrames[frame].label}</span><small>{heroFrames[frame].note}</small></div>
            <div className="hero-progress" aria-label={`Scene ${frame + 1} of ${heroFrames.length}`}>
              {heroFrames.map((scene, index) => <button key={scene.label} aria-label={`Show ${scene.label.toLowerCase()} scene`} aria-current={index === frame} onClick={() => setFrame(index)}><span style={{ transform: `scaleX(${index === frame ? 1 : 0})` }} /></button>)}
            </div>
            <a href="#intro" className="hero-scroll">SCROLL TO EXPLORE <ArrowDown size={13} /></a>
          </div>
          <span className="hero-side-label">GLOSSERA / INDIA</span>
        </div>
      </section>

      <AnimatedSection id="intro" className="intro-section section-wrap">
        <div className="intro-marker"><span>01</span><span className="rule" /><span>THE GLOSSERA WAY</span></div>
        <div className="intro-copy">
          <p className="eyebrow">CARE, WITHOUT THE COMPLICATION</p>
          <h2>More than clean.<br /><span>A better way to care.</span></h2>
          <p>Thoughtful automotive care for the everyday drive and the details you don’t want to miss. A growing collection of cleaning essentials, made to bring a little more intention to every wash.</p>
          <Link className="text-link" to="/about">Get to know us <ArrowUpRight size={15} /></Link>
        </div>
        <div className="intro-image-wrap">
          <img src={sceneUrl('exterior')} alt="Sculptural detail on a dark performance car" loading="lazy" />
          <span className="image-caption">A MOMENT OF CLARITY / 01</span>
          <span className="intro-image-index">G / 01</span>
        </div>
      </AnimatedSection>

      <section className="featured-section">
        <div className="section-wrap">
          <div className="section-heading">
            <div><p className="eyebrow">THE COLLECTION / 01</p><h2>Made for the<br /><span>whole ritual.</span></h2></div>
            <div className="section-heading-side"><p>From the first wash to the finishing touch. Explore the collection, one detail at a time.</p><Link className="text-link" to="/products">View all products <ArrowUpRight size={15} /></Link></div>
          </div>
          <div className="product-grid product-grid-featured">
            {liquidProducts.slice(0, 3).map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}
          </div>
        </div>
      </section>

      <AnimatedSection className="experience-section">
        <div className="experience-header section-wrap">
          <p className="eyebrow">GLOSSERA / FIELD NOTES</p>
          <h2>Every detail<br /><span>matters.</span></h2>
          <p>Good care is a collection of small, considered moments. Start where your vehicle needs it most.</p>
        </div>
        <div className="experience-grid">
          <Link to="/products?category=Shampoo" className="experience-tile tile-exterior">
            <img src={sceneUrl('exterior')} alt="Glossy exterior lines of a car" loading="lazy" />
            <span className="tile-number">01 / OUTSIDE</span><span className="tile-title">Exterior care <MoveUpRight size={18} /></span>
          </Link>
          <Link to="/products?category=Interior%20care" className="experience-tile tile-interior">
            <img src={sceneUrl('interior')} alt="Thoughtfully detailed car interior" loading="lazy" />
            <span className="tile-number">02 / INSIDE</span><span className="tile-title">Interior care <MoveUpRight size={18} /></span>
          </Link>
          <Link to="/products?category=Accessories" className="experience-tile tile-essentials">
            <img src={sceneUrl('essentials')} alt="Car care in progress in a detailing space" loading="lazy" />
            <span className="tile-number">03 / THE FINISH</span><span className="tile-title">Detailing essentials <MoveUpRight size={18} /></span>
          </Link>
        </div>
        <div className="experience-cta section-wrap"><span>Find your next essential.</span><Link className="button button-outline" to="/products">Explore the collection <ArrowUpRight size={15} /></Link></div>
      </AnimatedSection>

      <AnimatedSection className="accessory-teaser section-wrap">
        <div className="accessory-copy">
          <p className="eyebrow">THE FINISHING TOUCH / 02</p>
          <h2>Details make<br /><span>the difference.</span></h2>
          <p>Washing and detailing accessories for the moments that make a care routine your own.</p>
          <Link className="text-link" to="/products?category=Accessories">Discover accessories <ArrowUpRight size={15} /></Link>
        </div>
        <div className="accessory-card-stack">
          {accessoryProducts.slice(0, 3).map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}
        </div>
      </AnimatedSection>

      <section className="home-cta">
        <div className="home-cta-image" />
        <div className="home-cta-shade" />
        <div className="home-cta-content section-wrap">
          <p className="eyebrow">A BETTER WAY TO CARE</p>
          <h2>Let's talk<br /><em>automotive care.</em></h2>
          <Link className="button" to="/contact">Make an enquiry <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </main>
  );
}
