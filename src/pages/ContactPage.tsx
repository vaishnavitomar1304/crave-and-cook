import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {AlertCircle, ArrowRight, CheckCircle2, Copy, Mail, Send} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {OFFICIAL_AUTHOR} from '../data/author';

const SUPPORT_EMAIL = OFFICIAL_AUTHOR.email;

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedMailto, setPreparedMailto] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) next.fullName = 'Please enter your full name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (subject.trim().length < 3) next.subject = 'Please add a short subject.';
    if (message.trim().length < 10) next.message = 'Please write a message of at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const bodyText = `Name: ${fullName.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    const mailtoUrl = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(bodyText)}`;
    setPreparedMailto(mailtoUrl);

    // Trigger user's default mail client cleanly via mailto fallback
    window.location.href = mailtoUrl;
  };

  const handleCopyMessage = async () => {
    const text = `To: ${SUPPORT_EMAIL}\nSubject: ${subject.trim()}\nFrom: ${fullName.trim()} (${email.trim()})\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <SeoHead
        title="Contact Us — CRAVE & COOK"
        description="Reach out to CRAVE & COOK founder Vaishnavi Tomar for recipe suggestions, culinary questions, or feedback."
        canonicalPath="/contact"
      />

      <Breadcrumbs items={[{label: 'Contact Us'}]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 min-w-0 space-y-6">
          <div>
            <p className="text-xs tracking-[0.16em] uppercase text-[#795D7B] dark:text-[#EC278F] font-medium mb-2">
              Get in Touch
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241426] dark:text-[#FDF4FA] mb-3">
              Contact Us
            </h1>
            <p className="text-base text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
              Have a recipe question, ingredient density request, or feedback on any calculator? Write directly to our support inbox.
            </p>
          </div>

          <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D]/15 p-6 space-y-4">
            <h2 className="font-display text-xl font-semibold">Official Contact Email</h2>
            <a
              href={OFFICIAL_AUTHOR.mailto}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#241426] dark:text-[#EC278F] hover:underline break-all"
            >
              <Mail className="w-4 h-4 shrink-0 text-[#EC278F]" />
              {SUPPORT_EMAIL}
            </a>
            <div className="pt-3 border-t border-[#76127F]/12 dark:border-[#5E286D]/25 flex items-center gap-3.5">
              <img
                src={OFFICIAL_AUTHOR.photoPath}
                alt={OFFICIAL_AUTHOR.photoAlt}
                loading="lazy"
                className="w-12 h-12 rounded-full object-cover object-[50%_18%] ring-2 ring-[#F9DDF2] dark:ring-[#5E286D] shrink-0"
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#241426] dark:text-[#FDF4FA]">
                  {OFFICIAL_AUTHOR.name}
                </p>
                <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF]">
                  {OFFICIAL_AUTHOR.roleCard}
                </p>
                <Link
                  to={OFFICIAL_AUTHOR.aboutPath}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#76127F] dark:text-[#F9A8D4] hover:text-[#EC278F] mt-1"
                >
                  About Us <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 min-w-0 rounded-3xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D]/15 p-5 sm:p-8">
          <h2 className="font-display text-2xl font-semibold mb-1">Send a Message</h2>
          <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mb-6">
            Submitting this form validates your message and prepares an email via your device&apos;s mail client (direct server SMTP relay is not configured).
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-[#795D7B] dark:text-[#D9BEDF] mb-1.5">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF6FE] dark:bg-[#190920] border border-[#76127F]/20 dark:border-[#5E286D]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#795D7B] dark:text-[#EC278F] flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-[#795D7B] dark:text-[#D9BEDF] mb-1.5">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF6FE] dark:bg-[#190920] border border-[#76127F]/20 dark:border-[#5E286D]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#795D7B] dark:text-[#EC278F] flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-medium text-[#795D7B] dark:text-[#D9BEDF] mb-1.5">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Recipe inquiry, calculator feedback, or collaboration"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF6FE] dark:bg-[#190920] border border-[#76127F]/20 dark:border-[#5E286D]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-[#795D7B] dark:text-[#EC278F] flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-[#795D7B] dark:text-[#D9BEDF] mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF6FE] dark:bg-[#190920] border border-[#76127F]/20 dark:border-[#5E286D]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-[#795D7B] dark:text-[#EC278F] flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-cc-purple-btn dark:bg-[#EC278F] text-white dark:text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer hover:opacity-90 transition-opacity"
            >
              <Send className="w-4 h-4" />
              Open in Email App
            </button>
          </form>

          {preparedMailto && (
            <div className="mt-6 rounded-2xl bg-[#D9BEDF]/20 border border-[#5E286D]/35 p-4 space-y-2.5">
              <p className="text-xs font-semibold text-[#241426] dark:text-[#FDF4FA] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#241426] dark:text-[#F9A8D4]" />
                Email draft prepared for {SUPPORT_EMAIL}.
              </p>
              <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF]">
                If your browser did not automatically open an email app, click the direct link or copy your message below:
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={preparedMailto}
                  className="px-3.5 py-2 rounded-lg bg-cc-purple-btn dark:bg-[#EC278F] text-white dark:text-white text-xs font-semibold"
                >
                  Launch Mailto Link
                </a>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="px-3.5 py-2 rounded-lg bg-[#FFFFFF] dark:bg-[#190920] border border-[#76127F]/25 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copied ? 'Copied!' : 'Copy Message'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
