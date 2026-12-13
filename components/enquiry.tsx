'use client';

import { useState, useSyncExternalStore, type FormEvent } from 'react';
import { ArrowUpRight, CircleCheck, MessageCircle } from 'lucide-react';
import { fabrics, findFabric } from '@/lib/catalogue';

const fieldNames = ['person', 'company', 'email', 'phone', 'fabric', 'quantity', 'message'] as const;
type Field = (typeof fieldNames)[number];
type Errors = Partial<Record<Field, string>>;

function subscribe(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  return () => window.removeEventListener('popstate', onChange);
}

function fabricParameter() {
  return new URLSearchParams(window.location.search).get('fabric');
}

function FieldError({ field, errors }: { field: Field; errors: Errors }) {
  return errors[field] ? <p id={`${field}-error`} className="field-error">{errors[field]}</p> : null;
}

export function EnquiryForm() {
  const requested = useSyncExternalStore(subscribe, fabricParameter, () => null);
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const initial = findFabric(requested)?.slug ?? '';
  const [choice, setChoice] = useState<string>();
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function inputProps(field: Field) {
    return { id: field, 'aria-invalid': Boolean(errors[field]), 'aria-describedby': errors[field] ? `${field}-error` : undefined };
  }

  function focus(id: string) {
    requestAnimationFrame(() => document.getElementById(id)?.focus());
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const field = (id: Field) => form.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(`#${id}`)!;
    const value = (id: Field) => field(id).value.trim();
    const invalid: Errors = {};
    const phone = value('phone');
    const quantity = Number(value('quantity'));

    if (!value('person')) invalid.person = 'Enter a contact person.';
    if (!value('company')) invalid.company = 'Enter a company name.';
    if (!value('email') || field('email').validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'))) invalid.email = 'Enter a valid business email address.';
    if (phone && (!/^\+?[0-9\s().-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, '')))) {
      invalid.phone = 'Enter a phone number with 7 to 15 digits, or leave it blank.';
    }
    if (!findFabric(value('fabric'))) invalid.fabric = 'Choose a fabric from the catalogue.';
    if (!Number.isFinite(quantity) || quantity <= 0) invalid.quantity = 'Enter a quantity greater than zero.';
    if (!value('message')) invalid.message = 'Describe your fabric requirements.';
    setErrors(invalid);

    const firstInvalid = fieldNames.find((name) => invalid[name]);
    if (firstInvalid) {
      focus(firstInvalid);
      return;
    }
    form.reset();
    setSubmitted(true);
    setChoice(undefined);
    focus('enquiry-success');
  }

  if (submitted) {
    return (
      <div className="enquiry-form success-panel">
        <div role="status">
          <CircleCheck size={33} aria-hidden="true" />
          <h2 id="enquiry-success" tabIndex={-1}>Demo enquiry complete</h2>
          <p>Your entries were cleared. No message was sent or saved.</p>
        </div>
        <button type="button" className="action action-outline" onClick={() => { setSubmitted(false); focus('person'); }}>Start another demo</button>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;
  return (
    <form className="enquiry-form" noValidate method="dialog" autoComplete="off" onSubmit={submit}>
      <h2>Fabric enquiry demo</h2>
      <p className="form-note">Use sample details. All fields are required except phone.</p>
      {requested !== null && !initial && <p className="form-notice" role="status">This fabric link is unavailable. Choose a fabric below.</p>}
      {errorCount > 0 && <p className="form-notice" role="alert">Check {errorCount === 1 ? 'the highlighted field' : `the ${errorCount} highlighted fields`} below.</p>}
      <div className="form-grid">
        <div className="field"><label htmlFor="person">Contact person</label><input {...inputProps('person')} required maxLength={100} /><FieldError field="person" errors={errors} /></div>
        <div className="field"><label htmlFor="company">Company name</label><input {...inputProps('company')} required maxLength={150} /><FieldError field="company" errors={errors} /></div>
        <div className="field"><label htmlFor="email">Business email</label><input type="email" {...inputProps('email')} required maxLength={254} /><FieldError field="email" errors={errors} /></div>
        <div className="field"><label htmlFor="phone">Phone <span>(optional)</span></label><input type="tel" {...inputProps('phone')} maxLength={32} /><FieldError field="phone" errors={errors} /></div>
        <div className="field"><label htmlFor="fabric">Selected fabric</label><select {...inputProps('fabric')} required value={choice ?? initial} onChange={(event) => setChoice(event.target.value)}>
          <option value="">Choose a fabric</option>
          {fabrics.map(({ slug, name }) => <option value={slug} key={slug}>{name}</option>)}
        </select><FieldError field="fabric" errors={errors} /></div>
        <div className="field"><label htmlFor="quantity">Required quantity (m)</label><input type="number" {...inputProps('quantity')} inputMode="decimal" min="0" step="any" required /><FieldError field="quantity" errors={errors} /></div>
        <div className="field field-wide"><label htmlFor="message">Requirements</label><textarea {...inputProps('message')} required maxLength={2000} rows={4} placeholder="Sample end use, preferred colors, or finish" /><FieldError field="message" errors={errors} /></div>
      </div>
      <div className="form-actions">
        <button className="action action-solid" type="submit" disabled={!ready}>Simulate enquiry <ArrowUpRight size={18} aria-hidden="true" /></button>
        <p>Demonstration only. No data is sent or saved.</p>
      </div>
    </form>
  );
}

export function WhatsAppDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button type="button" className="action action-outline" aria-expanded={open} aria-controls="whatsapp-demo" onClick={() => setOpen(!open)}>
        <MessageCircle size={19} aria-hidden="true" /> WhatsApp demo
      </button>
      <div id="whatsapp-demo" role="status">
        {open && <div className="whatsapp-preview">
          <strong>Simulated WhatsApp conversation</strong>
          <p>Hi! I’d like to compare fabrics for an upcoming collection.</p>
          <p>No real contact was opened or messaged.</p>
        </div>}
      </div>
    </div>
  );
}
