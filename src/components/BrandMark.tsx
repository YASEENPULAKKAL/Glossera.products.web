import { Link } from 'react-router-dom';

interface BrandMarkProps {
  className?: string;
  linked?: boolean;
}

export function BrandMark({ className = '', linked = true }: BrandMarkProps) {
  const mark = (
    <span className={`brand-mark ${className}`}>
      <span className="brand-symbol" aria-hidden="true">
        <span />
      </span>
      <span className="brand-type">
        <strong>GLOSSERA</strong>
        <small>AUTOMOTIVE CARE</small>
      </span>
    </span>
  );
  return linked ? <Link to="/" aria-label="Glossera Automotive Care home">{mark}</Link> : mark;
}
