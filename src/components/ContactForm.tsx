'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';

interface ContactFormProps {
  directEmail: string;
}

export function ContactForm({ directEmail }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('AI Engineering Role');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, inquiryType, message, website }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok) {
        setStatus('error');
        setFeedback(data.error ?? 'Could not submit your message. Please email directly.');
        return;
      }

      setStatus('success');
      setFeedback('Message sent. Thank you for reaching out.');
      setName('');
      setEmail('');
      setMessage('');
      setWebsite('');
    } catch {
      setStatus('error');
      setFeedback('Network error. Please email directly.');
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-white/10 bg-[#11141C]/90 p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block font-mono-hud text-xs text-[#CBD2E0]">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0A0B0F] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6B7487] focus:border-[#F5C542] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block font-mono-hud text-xs text-[#CBD2E0]">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0A0B0F] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6B7487] focus:border-[#F5C542] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-inquiry" className="block font-mono-hud text-xs text-[#CBD2E0]">
          Inquiry Type
        </label>
        <select
          id="contact-inquiry"
          value={inquiryType}
          onChange={(e) => setInquiryType(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0A0B0F] px-3.5 py-2.5 font-mono-hud text-xs text-white focus:border-[#F5C542] focus:outline-none"
        >
          <option value="AI Engineering Role">AI Engineering Role</option>
          <option value="Contract Advisory">Contract Advisory</option>
          <option value="Collaboration">Collaboration</option>
          <option value="General">General</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block font-mono-hud text-xs text-[#CBD2E0]">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          minLength={10}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about the role, system, or project."
          className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0A0B0F] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6B7487] focus:border-[#F5C542] focus:outline-none"
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center gap-2 rounded-lg bg-[#F5C542] px-5 py-2.5 text-sm font-semibold text-[#0A0B0F] transition hover:brightness-110 disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {status === 'submitting' ? 'Sending...' : 'Send Message'}
        </button>

        <a
          href={`mailto:${directEmail}`}
          className="inline-flex items-center gap-1.5 font-mono-hud text-xs text-[#9AA3B5] transition hover:text-[#F5C542]"
        >
          <Mail className="h-3.5 w-3.5 text-[#F5C542]" />
          Or email {directEmail}
        </a>
      </div>

      {status === 'success' && (
        <p className="inline-flex items-center gap-2 font-mono-hud text-xs text-[#22C55E]">
          <CheckCircle2 className="h-4 w-4" />
          {feedback}
        </p>
      )}
      {status === 'error' && (
        <p role="alert" className="font-mono-hud text-xs text-[#FF6B63]">
          {feedback}
        </p>
      )}
    </form>
  );
}
