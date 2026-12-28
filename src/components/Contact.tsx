import React, { useRef, useState } from 'react';
import { useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { ArrowUpRight, Mail, MapPin, Phone, Send } from 'lucide-react';
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { profile, socials } from '../data';

const Contact = () => {
  const root = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const sendMessage = useMutation(api.messages.sendMessage);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitStatus('idle');
    try {
      await sendMessage(formData);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      setSubmitStatus('error');
      console.error('Error sending message:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useGSAP(
    (_ctx, contextSafe) => {
      let live = true;
      if (prefersReducedMotion()) return;
      document.fonts.ready.then(contextSafe!(() => {
        if (!live) return;
        const split = SplitText.create('.contact-title', { type: 'lines', mask: 'lines' });
        gsap.from(split.lines, {
          yPercent: 110,
          duration: 1.1,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.contact-title', start: 'top 80%' },
        });
      }));
      return () => {
        live = false;
      };
    },
    { scope: root }
  );

  const info = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { icon: MapPin, label: 'Location', value: profile.location },
  ];

  return (
    <section ref={root} id="contact" className="relative overflow-hidden bg-panel py-28 md:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-violet/20 blur-[140px]" />
      <div className="container-x relative">
        <p className="eyebrow mb-8">Get in touch</p>
        <h2 className="contact-title heading max-w-5xl text-5xl md:text-8xl">
          Ready to start your next project? <span className="gradient-text">Let's talk.</span>
        </h2>

        <div className="mt-20 grid gap-16 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="max-w-md text-lg leading-relaxed text-haze">
              I'm always open to discussing new opportunities, interesting projects and potential collaborations. Whether you're a startup building your first
              product or an established company enhancing your digital presence, I'd love to hear from you.
            </p>

            <ul className="mt-10 divide-y divide-line border-y border-line">
              {info.map(({ icon: Icon, label, value, href }) => {
                const body = (
                  <>
                    <Icon size={20} className="text-violet" />
                    <span className="w-20 text-sm text-haze">{label}</span>
                    <span className="flex-1 font-medium">{value}</span>
                    {href && <ArrowUpRight size={18} className="text-haze transition group-hover:rotate-45 group-hover:text-white" />}
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} className="group flex items-center gap-4 py-5">
                        {body}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 py-5">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              {socials.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2 text-sm">
                  {s.name} <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl border border-line bg-ink p-6 md:p-10">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm text-haze">Your name</span>
                <input name="name" value={formData.name} onChange={handleChange} required className="field" placeholder="Enter your name" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-haze">Email address</span>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required className="field" placeholder="you@company.com" />
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm text-haze">Subject</span>
              <input name="subject" value={formData.subject} onChange={handleChange} required className="field" placeholder="Project discussion" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-haze">Message</span>
              <textarea name="message" value={formData.message} onChange={handleChange} required rows={5} className="field resize-none" placeholder="Tell me about your project..." />
            </label>

            <button type="submit" disabled={isLoading} className="btn-primary w-full !py-4 disabled:cursor-not-allowed disabled:opacity-60">
              <Send size={18} />
              {isLoading ? 'Sending...' : 'Send message'}
            </button>

            <div aria-live="polite">
              {submitStatus === 'success' && (
                <p className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-emerald-300">Message sent successfully! I'll get back to you soon.</p>
              )}
              {submitStatus === 'error' && (
                <p className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-red-300">Failed to send message. Please try again.</p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
