import React, {useState} from 'react';
import {CheckCircle2, AlertCircle, Send} from 'lucide-react';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email: cleaned}),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus('error');
        setFeedback(data.message || 'Unable to save subscription right now.');
        return;
      }
      setStatus('success');
      setFeedback(data.message);
      if (!data.alreadySubscribed) {
        setEmail('');
      }
    } catch {
      setStatus('error');
      setFeedback('Could not reach the subscription service. Please try again.');
    }
  };

  return (
    <section className="w-full max-w-full py-12 sm:py-16 px-4 sm:px-6">
      <div className="bg-cc-hero shadow-cc-nav w-full max-w-5xl mx-auto rounded-[32px] border border-white/15 p-7 sm:p-12 text-center text-white">
        <p className="text-xs tracking-[0.2em] uppercase text-[#F9DDF2] font-bold mb-3">
          CRAVE &amp; COOK Dispatch
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-3 text-balance">
          Fresh Flavours, Straight to Your Inbox.
        </h2>
        <p className="text-sm sm:text-base text-[#F9DDF2]/90 max-w-xl mx-auto mb-7 leading-relaxed">
          Receive seasonal recipes, practical spice and technique notes, and new kitchen calculators directly from CRAVE &amp; COOK.
        </p>

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md mx-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 min-w-0"
          noValidate
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            className="w-full flex-1 min-w-0 px-5 py-3.5 rounded-full bg-white text-[#241426] border border-white/20 text-sm placeholder:text-[#795D7B] focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
          />
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="bg-cc-cta px-6 py-3.5 rounded-full text-white text-sm font-bold inline-flex items-center justify-center gap-2 hover:brightness-105 transition-all disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer shadow-lg"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            {status === 'submitting' ? 'Saving...' : 'Subscribe'}
          </button>
        </form>

        {status === 'success' && feedback && (
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-[#C9F0D6] font-semibold">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            {feedback}
          </p>
        )}
        {status === 'error' && feedback && (
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-[#F9DDF2] font-semibold">
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            {feedback}
          </p>
        )}
      </div>
    </section>
  );
}
