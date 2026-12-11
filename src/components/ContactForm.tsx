import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { businessConfig } from '../config';

const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(100),
  email: z.string().trim().email('Enter a valid email address.'),
  phone: z.string().trim().max(30).optional(),
  type: z.enum(['Product enquiry', 'Bulk purchase', 'Dealer/distributor enquiry', 'Business partnership', 'General enquiry']),
  message: z.string().trim().min(10, 'Please add a little more detail (at least 10 characters).').max(2000),
  website: z.string().max(0).optional(),
});

type EnquiryValues = z.infer<typeof enquirySchema>;

export function ContactForm() {
  const [notice, setNotice] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { type: 'Product enquiry', website: '' },
  });

  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(null), 8000);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  const onSubmit = (values: EnquiryValues) => {
    if (values.website) return;
    if (!businessConfig.email) {
      setNotice({ kind: 'error', text: 'Enquiry delivery is not configured yet. Please check back soon; no message has been sent.' });
      return;
    }
    const subject = encodeURIComponent(`${values.type} — GLOSSERA website`);
    const body = encodeURIComponent(`Name: ${values.name}\nEmail: ${values.email}\nPhone: ${values.phone || 'Not provided'}\n\n${values.message}`);
    window.location.href = `mailto:${businessConfig.email}?subject=${subject}&body=${body}`;
    setNotice({ kind: 'success', text: 'Your email app has been opened with the enquiry details. Please send the draft to complete your enquiry.' });
    reset({ type: 'Product enquiry', website: '' });
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-grid">
        <label className="field"><span>Your name</span><input autoComplete="name" placeholder="How should we address you?" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} {...register('name')} />{errors.name && <small className="field-error" id="name-error">{errors.name.message}</small>}</label>
        <label className="field"><span>Email address</span><input type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} {...register('email')} />{errors.email && <small className="field-error" id="email-error">{errors.email.message}</small>}</label>
        <label className="field"><span>Phone number <small>Optional</small></span><input type="tel" autoComplete="tel" placeholder="Include country code if outside India" {...register('phone')} /></label>
        <label className="field"><span>Enquiry type</span><select {...register('type')}><option>Product enquiry</option><option>Bulk purchase</option><option>Dealer/distributor enquiry</option><option>Business partnership</option><option>General enquiry</option></select></label>
        <label className="field field-wide"><span>Your message</span><textarea rows={5} placeholder="Tell us what you are looking for..." aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} {...register('message')} />{errors.message && <small className="field-error" id="message-error">{errors.message.message}</small>}</label>
        <label className="honeypot" aria-hidden="true">Leave this empty<input tabIndex={-1} autoComplete="off" {...register('website')} /></label>
      </div>
      {notice && <p className={`form-notice ${notice.kind}`} role="status">{notice.kind === 'success' && <CheckCircle2 size={17} />}{notice.text}</p>}
      <div className="form-submit-row">
        <p>We’ll use your details only to respond to this enquiry.</p>
        <button type="submit" className="button" disabled={isSubmitting}>Send enquiry <ArrowUpRight size={16} /></button>
      </div>
    </form>
  );
}
