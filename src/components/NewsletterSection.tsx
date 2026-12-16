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
      <div className="w-full max-w-5xl mx-auto rounded-3xl bg-[#F9DFCC]/65 dark:bg-[#242E27] border border-[#79543D]/15 dark:border-[#A9B99A]/20 p-6 sm:p-12 text-center">
        <p className="text-xs tracking-[0.18em] uppercase text-[#79543D] dark:text-[#F4A261] font-medium mb-3">
          CRAVE &amp; COOK Dispatch
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-3 text-balance">
          Fresh Flavours, Straight to Your Inbox.
        </h2>
        <p className="text-sm sm:text-base text-[#79543D] dark:text-[#C8C5B9] max-w-xl mx-auto mb-7 leading-relaxed">
          Receive seasonal recipes, practical spice and technique notes, and new kitchen tools directly from CRAVE &amp; COOK.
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
            className="w-full flex-1 min-w-0 px-4 py-3 rounded-xl bg-[#FFFFFF] dark:bg-[#151A17] border border-[#79543D]/25 dark:border-[#A9B99A]/25 text-sm text-[#354B3C] dark:text-[#FFF7EB] placeholder:text-[#79543D]/55 dark:placeholder:text-[#C8C5B9]/55 focus:outline-none focus:ring-2 focus:ring-[#F4A261]"
          />
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="px-6 py-3 rounded-xl bg-[#354B3C] dark:bg-[#F4A261] text-[#FFF8EF] dark:text-[#151A17] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            {status === 'submitting' ? 'Saving...' : 'Subscribe'}
          </button>
        </form>

        {status === 'success' && feedback && (
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-[#354B3C] dark:text-[#A9B99A] font-medium">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            {feedback}
          </p>
        )}
        {status === 'error' && feedback && (
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-[#79543D] dark:text-[#F4A261] font-medium">
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            {feedback}
          </p>
        )}
      </div>
    </section>
  );
}
