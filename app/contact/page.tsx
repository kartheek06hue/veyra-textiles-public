import type { Metadata } from 'next';
import { Mail, MapPin } from 'lucide-react';
import { EnquiryForm, WhatsAppDemo } from '@/components/enquiry';

export const metadata: Metadata = { title: 'Contact and demo enquiries', description: 'Try a simulated wholesale fabric enquiry with Veyra Textiles.' };

export default function Contact() {
  return (
    <>
      <section className="page-intro">
        <div className="wrap"><p className="eyebrow">Trade enquiries</p><h1>Tell us what you’re sourcing</h1><p>Try a B2B enquiry with a sample fabric, an estimated quantity and a short brief.</p></div>
      </section>
      <section className="wrap section contact-grid" aria-label="Enquiries and contact information">
        <EnquiryForm />
        <aside className="contact-info">
          <p className="eyebrow">Fictional business details</p>
          <h2>Veyra Textiles</h2>
          <ul>
            <li><MapPin size={19} aria-hidden="true" /> Surat, Gujarat, India</li>
            <li><Mail size={19} aria-hidden="true" /> <span>enquiries@veyratextiles.example</span></li>
          </ul>
          <p>Sample location and email for this portfolio demo.</p>
          <WhatsAppDemo />
        </aside>
      </section>
    </>
  );
}
