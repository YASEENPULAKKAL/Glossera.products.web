import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { AnimatedSection } from '../components/AnimatedSection';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import { sceneUrl } from '../data/media';
import { products } from '../data/products';

export function ProductDetail() {
  const { slug } = useParams();
  const product = products.find((item) => item.slug === slug);
  const [gallery, setGallery] = useState(0);
  if (!product) return <Navigate to="/products" replace />;
  const related = products.filter((item) => item.kind === product.kind && item.slug !== product.slug).slice(0, 3);
  const isAccessory = product.kind === 'accessory';
  const galleryTabs = ['Product view', 'Care in context'];

  return (
    <main id="page-content" className="inner-page product-detail-page">
      <div className="section-wrap breadcrumb"><Link to="/products"><ArrowLeft size={14} /> All products</Link><ChevronRight size={13} /><span>{product.name}</span></div>
      <section className="product-detail section-wrap">
        <div className="detail-gallery">
          <div className={`detail-image ${gallery === 1 ? 'detail-scene' : ''}`}>
            {gallery === 0 ? <ProductVisual product={product} /> : <img src={sceneUrl(isAccessory ? 'essentials' : 'detail')} alt={`${product.name} shown in an automotive-care setting`} />}
            <span className="detail-image-number">G / {String(gallery + 1).padStart(2, '0')}</span>
          </div>
          <div className="gallery-tabs" role="group" aria-label="Product gallery">
            {galleryTabs.map((tab, index) => <button key={tab} aria-pressed={gallery === index} className={gallery === index ? 'active' : ''} onClick={() => setGallery(index)}>{tab}<span>0{index + 1}</span></button>)}
          </div>
        </div>
        <div className="detail-copy">
          <p className="eyebrow">{product.grade ? `${product.grade} grade · ` : ''}{product.category}</p>
          <h1>{product.name.split(' ').map((word, index) => index === 0 ? <span key={word}>{word} </span> : <em key={word}>{word} </em>)}</h1>
          <p className="detail-description">{product.description}</p>
          <div className="detail-meta"><div><span>COLLECTION</span><strong>{product.kind === 'liquid' ? 'Automotive care' : 'Detailing essentials'}</strong></div><div><span>PACKAGING</span><strong>{product.size}</strong></div></div>
          <div className="detail-points"><p><Check size={15} /> Product information to be confirmed</p><p><Check size={15} /> Final instructions provided on product label</p></div>
          <Link className="button detail-enquire" to="/contact" state={{ product: product.name }}>Enquire about this product <ArrowUpRight size={16} /></Link>
          <p className="detail-disclaimer">No unverified technical specifications or performance claims are stated.</p>
        </div>
      </section>

      <AnimatedSection className="detail-guidance">
        <div className="section-wrap guidance-grid">
          <div><p className="eyebrow">BEFORE YOU BEGIN / 01</p><h2>Good to<br /><span>know.</span></h2><p>Use and care guidance will be updated when confirmed product information is available.</p></div>
          <div className="guidance-card"><span>USAGE INSTRUCTIONS</span><h3>Follow the label.</h3><p>Refer to the final product label for complete instructions. Specific usage directions are to be confirmed.</p></div>
          <div className="guidance-card"><span>IMPORTANT PRECAUTIONS</span><h3>Check before use.</h3><p>Read the final product label and test on a small, inconspicuous area where appropriate. Product-specific precautions are to be confirmed.</p></div>
        </div>
      </AnimatedSection>

      {related.length > 0 && <AnimatedSection className="related-section section-wrap">
        <div className="section-heading"><div><p className="eyebrow">KEEP EXPLORING / 02</p><h2>Related <span>essentials.</span></h2></div><Link className="text-link" to="/products">All products <ArrowRight size={15} /></Link></div>
        <div className="product-grid">{related.map((item, index) => <ProductCard key={item.slug} product={item} index={index} />)}</div>
      </AnimatedSection>}
    </main>
  );
}
