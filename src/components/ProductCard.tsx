import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../data/products';
import { ProductVisual } from './ProductVisual';

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.article className="product-card" initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55, delay: (index % 4) * 0.07 }}>
      <Link to={`/products/${product.slug}`} className="product-card-visual" aria-label={`View ${product.name}`}>
        <span className="product-index">{String(index + 1).padStart(2, '0')}</span>
        <ProductVisual product={product} />
        <span className="product-open"><ArrowUpRight size={18} /></span>
      </Link>
      <div className="product-card-info">
        <div>
          <span className="eyebrow">{product.grade ? `${product.grade} grade · ${product.category}` : product.category}</span>
          <h3><Link to={`/products/${product.slug}`}>{product.name}</Link></h3>
          <p>{product.description}</p>
        </div>
        <div className="product-card-bottom">
          <span>{product.size}</span>
          <Link className="text-link" to="/contact" state={{ product: product.name }}>Enquire <ArrowUpRight size={14} /></Link>
        </div>
      </div>
    </motion.article>
  );
}
