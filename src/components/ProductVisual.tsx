import type { Product } from '../data/products';

interface ProductVisualProps {
  product: Product;
  className?: string;
}

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
  const isBottle = product.visual === 'bottle' || product.visual === 'spray';
  return (
    <div className={`product-visual ${isBottle ? 'visual-bottle' : `visual-${product.visual}`} ${className}`} style={{ '--product-accent': product.accent } as React.CSSProperties} aria-label={`${product.name} product concept`} role="img">
      {isBottle ? (
        <svg viewBox="0 0 280 340" className="bottle-art" aria-hidden="true">
          <defs>
            <linearGradient id={`body-${product.slug}`} x1="0" x2="1">
              <stop offset="0" stopColor="#0d0f11" />
              <stop offset=".35" stopColor="#25292d" />
              <stop offset=".62" stopColor="#111315" />
              <stop offset="1" stopColor="#070809" />
            </linearGradient>
            <linearGradient id={`cap-${product.slug}`} x1="0" x2="1">
              <stop stopColor="#5b6065" />
              <stop offset=".45" stopColor="#17191c" />
              <stop offset="1" stopColor="#41464b" />
            </linearGradient>
          </defs>
          {product.visual === 'spray' && <><path d="M119 60h47v22h-47z" fill="#17191b" /><path d="M139 46h72v14h-72z" rx="4" fill="#23272b" /><path d="M197 45h28v8h-28z" fill="#737980" /><path d="M148 80h37v18h-37z" fill="#292d31" /></>}
          {product.visual === 'bottle' && <><path d="M116 36h48v24h-48z" fill={`url(#cap-${product.slug})`} /><path d="M111 56h58v17h-58z" fill="#272b2f" /></>}
          <path d="M101 91q0-12 13-12h57q13 0 13 12l8 27q24 15 24 48v108q0 23-22 23H92q-22 0-22-23V166q0-33 24-48z" fill={`url(#body-${product.slug})`} stroke="#50565c" strokeWidth="1.5" />
          <path d="M96 143h94v110H96z" fill="#111316" stroke="#42474d" />
          <path d="M96 143h94v5H96z" fill="var(--product-accent)" />
          <path d="M110 165h66" stroke="#737981" strokeWidth="1" />
          <text x="143" y="185" textAnchor="middle" fill="#e6e8eb" fontSize="11" fontFamily="Arial,sans-serif" letterSpacing="2.1" fontWeight="700">GLOSSERA</text>
          <text x="143" y="198" textAnchor="middle" fill="#81878e" fontSize="5.6" fontFamily="Arial,sans-serif" letterSpacing="1.7">AUTOMOTIVE CARE</text>
          <path d="M119 211h48" stroke="#43484e" />
          <text x="143" y="229" textAnchor="middle" fill="#d6d9dc" fontSize="9" fontFamily="Arial,sans-serif" letterSpacing="1.1">{product.mark}</text>
          <text x="143" y="241" textAnchor="middle" fill="#777e85" fontSize="5.4" fontFamily="Arial,sans-serif" letterSpacing=".8">{product.category.toUpperCase()}</text>
          <path d="M90 164v79" stroke="#737a81" strokeOpacity=".22" strokeWidth="2" />
          <ellipse cx="142" cy="301" rx="75" ry="9" fill="#000" opacity=".3" />
        </svg>
      ) : (
        <svg viewBox="0 0 280 260" className="accessory-art" aria-hidden="true">
          <ellipse cx="140" cy="223" rx="92" ry="12" fill="#000" opacity=".28" />
          {product.visual === 'cloth' && <g transform="rotate(-11 140 130)"><rect x="57" y="59" width="166" height="135" rx="8" fill="#25292d" stroke="#565d64" /><path d="M68 72h144v109H68z" fill="none" stroke="#6b7279" strokeDasharray="2 4" /><text x="140" y="132" textAnchor="middle" fill="#c4c8ce" fontSize="12" letterSpacing="2" fontFamily="Arial">GLOSSERA</text></g>}
          {product.visual === 'towel' && <g transform="rotate(-8 140 130)"><rect x="48" y="57" width="184" height="138" rx="15" fill="#202327" stroke="#50575e" /><path d="M58 70h164v112H58z" fill="none" stroke="#71787f" strokeDasharray="1 5" /><path d="M70 83h140v86H70z" fill="#292d31" /><text x="140" y="132" textAnchor="middle" fill="#d7dade" fontSize="12" letterSpacing="2" fontFamily="Arial">GLOSSERA</text></g>}
          {product.visual === 'mitt' && <g transform="rotate(13 140 130)"><path d="M105 189V91q0-12 10-12t10 12V58q0-12 10-12t10 12v31-41q0-12 11-12t11 12v44-35q0-12 11-12t11 12v54l13-17q11-12 20-3t1 20l-30 47q-11 20-32 20h-36q-25 0-25-24z" fill="#292d31" stroke="#697078" strokeWidth="2" /><text x="150" y="161" textAnchor="middle" fill="#c4c8ce" fontSize="8" letterSpacing="1.2" fontFamily="Arial">GLOSSERA</text></g>}
          {product.visual === 'brush' && <g transform="rotate(-24 140 130)"><rect x="116" y="68" width="49" height="121" rx="17" fill="#373c41" stroke="#767e85" /><rect x="111" y="48" width="59" height="48" rx="15" fill="#22262a" stroke="#646b72" /><path d="M118 51v38m9-39v39m9-40v40m9-38v38m9-33v33m9-28v28" stroke="#969da4" strokeWidth="2" /><text x="140" y="140" textAnchor="middle" fill="#c4c8ce" fontSize="7" letterSpacing=".7" fontFamily="Arial">GLOSSERA</text></g>}
          {product.visual === 'pad' && <g transform="rotate(-16 140 130)"><rect x="79" y="72" width="124" height="112" rx="35" fill="#30353a" stroke="#70777e" strokeWidth="2" /><rect x="90" y="82" width="102" height="92" rx="30" fill="#202428" stroke="#4c535a" /><text x="141" y="134" textAnchor="middle" fill="#c4c8ce" fontSize="9" letterSpacing="1.3" fontFamily="Arial">GLOSSERA</text></g>}
        </svg>
      )}
      <span className="visual-glow" aria-hidden="true" />
    </div>
  );
}
