import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatedSection } from '../components/AnimatedSection';
import { ProductCard } from '../components/ProductCard';
import { accessoryProducts, comparisonRows, products } from '../data/products';

const filters = ['All products', 'Shampoo', 'Tyre care', 'Glass care', 'Interior care', 'Accessories'];
const filterKey = (filter: string) => filter === 'All products' ? '' : filter;

export function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const active = searchParams.get('category') || 'All products';
  const shown = useMemo(() => active === 'All products' ? products : products.filter((product) => product.category === active), [active]);

  return (
    <main id="page-content" className="inner-page">
      <section className="page-hero products-hero">
        <div className="page-hero-image" />
        <div className="page-hero-shade" />
        <div className="section-wrap page-hero-content">
          <p className="eyebrow">THE GLOSSERA COLLECTION / 2026</p>
          <h1>Care for<br /><em>every detail.</em></h1>
          <p>Cleaning essentials and considered accessories for a more rewarding vehicle-care ritual.</p>
          <span className="page-hero-count">01 — 12 / THE COLLECTION</span>
        </div>
      </section>

      <AnimatedSection className="catalog-section section-wrap">
        <div className="catalog-top">
          <div><p className="eyebrow">EXPLORE THE COLLECTION</p><h2>Find your <span>essential.</span></h2></div>
          <p>Product details and packaging are being finalised. Select a product to learn more or get in touch with an enquiry.</p>
        </div>
        <div className="filter-row" role="group" aria-label="Filter products by category">
          {filters.map((filter) => (
            <button key={filter} className={active === filter ? 'filter-chip active' : 'filter-chip'} aria-pressed={active === filter} onClick={() => setSearchParams(filterKey(filter) ? { category: filterKey(filter) } : {})}>{filter}<span>{filter === 'All products' ? products.length : products.filter((product) => product.category === filter).length}</span></button>
          ))}
        </div>
        <div className="product-grid">
          {shown.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}
        </div>
        {shown.length === 0 && <p className="empty-state">No products in this category just yet.</p>}
      </AnimatedSection>

      {(active === 'All products' || active === 'Shampoo') && (
        <AnimatedSection id="shampoo-guide" className="comparison-section">
          <div className="section-wrap">
            <div className="comparison-heading"><div><p className="eyebrow">A CLOSER LOOK / 01</p><h2>Three grades.<br /><span>One considered wash.</span></h2></div><Link className="text-link" to="/products/wash-basic">Explore GLOSSERA WASH <ArrowUpRight size={15} /></Link></div>
            <div className="comparison-scroll">
              <table className="comparison-table">
                <thead><tr><th>At a glance</th><th>Basic</th><th>Mid</th><th>Premium</th></tr></thead>
                <tbody>{comparisonRows.map(([label, ...values]) => <tr key={label}><th scope="row">{label}</th>{values.map((value, index) => <td key={`${label}-${index}`}>{value}</td>)}</tr>)}</tbody>
              </table>
            </div>
            <p className="comparison-note">Details are subject to confirmation. No technical performance or dilution claims are implied.</p>
          </div>
        </AnimatedSection>
      )}

      {(active === 'All products' || active === 'Accessories') && (
        <AnimatedSection className="accessory-strip section-wrap">
          <div className="accessory-strip-copy"><p className="eyebrow">DETAILING ESSENTIALS / 02</p><h2>The tools<br /><span>of the ritual.</span></h2><p>Accessories for every step, from the first wash to the final wipe.</p><Link className="text-link" to="/products?category=Accessories">See all accessories <ArrowRight size={15} /></Link></div>
          <div className="accessory-strip-grid">{accessoryProducts.slice(0, 3).map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}</div>
        </AnimatedSection>
      )}
    </main>
  );
}
