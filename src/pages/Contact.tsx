import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { AnimatedSection } from '../components/AnimatedSection';
import { ContactForm } from '../components/ContactForm';
import { businessConfig } from '../config';

export function Contact() {
  const location = useLocation();
  const selectedProduct = (location.state as { product?: string } | null)?.product;
  return (
    <main id="page-content" className="inner-page">
      <section className="contact-heading section-wrap">
        <div className="contact-title">
          <p className="eyebrow">WE’RE HERE TO HELP / 01</p>
          <h1>Let's talk<br /><em>automotive care.</em></h1>
          <p>Have a product question or exploring a business enquiry? Send us a note and we’ll be glad to hear from you.</p>
        </div>
        <div className="contact-art" aria-hidden="true"><div className="contact-orbit orbit-one" /><div className="contact-orbit orbit-two" /><span>G</span><small>GLOSSERA<br />AUTOMOTIVE CARE</small></div>
      </section>
      <AnimatedSection className="contact-body section-wrap">
        <div className="contact-aside">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>Start a<br /><span>conversation.</span></h2>
          <p>Tell us what you have in mind. We welcome product, trade and partnership enquiries.</p>
          <div className="contact-details">
            {businessConfig.email && <a href={`mailto:${businessConfig.email}`}><Mail size={17} /><span><small>EMAIL</small>{businessConfig.email}</span><ArrowUpRight size={15} /></a>}
            {businessConfig.phone && <a href={`tel:${businessConfig.phone}`}><Phone size={17} /><span><small>PHONE</small>{businessConfig.phone}</span><ArrowUpRight size={15} /></a>}
            {businessConfig.whatsapp && <a href={`https://wa.me/${businessConfig.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer"><Phone size={17} /><span><small>WHATSAPP</small>Message our team</span><ArrowUpRight size={15} /></a>}
            {businessConfig.address && <div><MapPin size={17} /><span><small>ADDRESS</small>{businessConfig.address}</span></div>}
            {!businessConfig.email && !businessConfig.phone && !businessConfig.whatsapp && !businessConfig.address && <p className="config-note">Official business contact details will be added here when confirmed.</p>}
          </div>
        </div>
        <div className="contact-form-wrap">
          <div className="form-heading"><p className="eyebrow">SEND AN ENQUIRY</p>{selectedProduct && <span>ABOUT: {selectedProduct}</span>}</div>
          <ContactForm />
        </div>
      </AnimatedSection>
      <AnimatedSection className="contact-legal section-wrap" id="privacy">
        <p className="eyebrow">SITE INFORMATION</p>
        <h2>Privacy &amp; terms</h2>
        <div><p>This website does not store or transmit enquiry form submissions to a server. If business email delivery is configured, submitting the form opens your email application with a draft for you to review and send. Your details are not sent until you send that email.</p><p>Product descriptions, packaging and availability are subject to confirmation. Please refer to the product label for final usage instructions and precautions. Contact the GLOSSERA team before relying on any product information.</p></div>
      </AnimatedSection>
    </main>
  );
}
