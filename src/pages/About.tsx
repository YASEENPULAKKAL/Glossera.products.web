import { ArrowUpRight, CircleDot, Fingerprint, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatedSection } from '../components/AnimatedSection';
import { sceneUrl } from '../data/media';

export function About() {
  return (
    <main id="page-content" className="inner-page">
      <section className="page-hero about-hero">
        <div className="page-hero-image" />
        <div className="page-hero-shade" />
        <div className="section-wrap page-hero-content">
          <p className="eyebrow">A LITTLE MORE ABOUT US</p>
          <h1>More than clean.<br /><em>A better way to care.</em></h1>
          <p>A considered approach to automotive care, built around the details that make the drive yours.</p>
        </div>
      </section>

      <AnimatedSection className="about-intro section-wrap">
        <div className="about-index"><span>01</span><span>OUR POINT OF VIEW</span></div>
        <div className="about-story">
          <p className="eyebrow">MEET GLOSSERA</p>
          <h2>Care should feel<br /><span>simple, effective<br />and satisfying.</span></h2>
          <div className="about-prose"><p>GLOSSERA is an automotive-care brand focused on developing practical cleaning and detailing products for everyday car owners and automotive enthusiasts.</p><p>From regular car washing to interior cleaning and detailing accessories, our goal is to make vehicle care more accessible, convenient and enjoyable.</p><p>We believe that caring for your vehicle should be simple, effective and satisfying.</p></div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="about-image-band">
        <img src={sceneUrl('reveal')} alt="Sleek automotive silhouette in a dramatic setting" loading="lazy" />
        <div className="about-image-caption"><span>GLOSSERA / AUTOMOTIVE CARE</span><span>BRING BACK THE GLOSS.</span></div>
      </AnimatedSection>

      <AnimatedSection className="values-section section-wrap">
        <div className="values-heading"><p className="eyebrow">WHAT GUIDES US / 02</p><h2>Good care is<br /><span>in the details.</span></h2></div>
        <div className="values-list">
          <article><span className="value-icon"><CircleDot size={19} /></span><div><h3>Made to make sense</h3><p>Practical product ideas, for real routines and the vehicles we use every day.</p></div><span className="value-no">01</span></article>
          <article><span className="value-icon"><Fingerprint size={19} /></span><div><h3>Considered by design</h3><p>A consistent, thoughtful approach to the way we create and present automotive-care essentials.</p></div><span className="value-no">02</span></article>
          <article><span className="value-icon"><Sparkles size={19} /></span><div><h3>Room to enjoy the ritual</h3><p>Making the time spent caring for your vehicle feel a little more rewarding.</p></div><span className="value-no">03</span></article>
        </div>
      </AnimatedSection>

      <section className="about-cta">
        <div className="section-wrap about-cta-inner"><div><p className="eyebrow">EXPLORE GLOSSERA</p><h2>Start with<br /><em>the essentials.</em></h2></div><Link className="button" to="/products">Explore the collection <ArrowUpRight size={16} /></Link></div>
      </section>
    </main>
  );
}
