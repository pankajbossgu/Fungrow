'use client';

import Link from 'next/link';
import { motion, useInView, animate } from 'framer-motion';
import { ArrowRight, ChevronDown, Loader2, Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { faqs, stats, testimonials } from '@/lib/data';

type ButtonProps = { href: string; children: React.ReactNode; variant?: 'primary' | 'secondary' | 'light'; ariaLabel?: string };

export function PremiumButton({ href, children, variant = 'primary', ariaLabel }: ButtonProps) {
  const [loading, setLoading] = useState(false);
  const base = 'focus-ring group relative inline-flex min-h-12 items-center justify-center overflow-hidden rounded-full px-6 py-3 font-bold transition duration-300 hover:-translate-y-0.5 active:translate-y-0';
  const styles = {
    primary: 'bg-brand-500 text-white shadow-glow hover:bg-brand-600',
    secondary: 'border border-slate-200 bg-white/70 text-slate-900 shadow-soft hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:bg-white/5 dark:text-white',
    light: 'bg-white text-brand-700 shadow-soft hover:bg-brand-50',
  }[variant];
  return (
    <Link href={href} aria-label={ariaLabel} onClick={() => setLoading(true)} className={`${base} ${styles}`}>
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden /> : null}
      <span className="relative z-10 flex items-center gap-2">{children}<ArrowRight size={18} aria-hidden /></span>
    </Link>
  );
}

export function AnimatedStats() {
  return <>{stats.map((s) => <CounterCard key={s.label} {...s} />)}</>;
}

function CounterCard({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, margin: '-80px' });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const number = Number(value.replace(/[^\d.]/g, '')) || 0;
    const controls = animate(0, number, { duration: 1.2, ease: 'easeOut', onUpdate: (latest) => { if (ref.current) ref.current.textContent = `${value.includes('₹') ? '₹' : ''}${Math.round(latest).toLocaleString('en-IN')}${value.includes('Cr') ? 'Cr+' : value.includes('K') ? 'K+' : value.includes('/5') ? '/5' : value.includes('+') ? '+' : ''}`; } });
    return () => controls.stop();
  }, [inView, value]);
  return <motion.div ref={cardRef} whileHover={{ y: -6, scale: 1.02 }} className="glass-card rounded-2xl p-6 text-center"><div className="text-3xl font-black text-brand-500"><span ref={ref}>0</span></div><p className="mt-1 text-sm uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</p></motion.div>;
}

export function FAQAccordion() {
  return <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft dark:border-white/10 dark:bg-white/5">{faqs.map(([q,a], i) => <details key={q} className="group border-b border-slate-200 p-6 last:border-b-0 open:bg-brand-50/80 dark:border-white/10 dark:open:bg-brand-500/10"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold focus:outline-none focus-visible:text-brand-600">{q}<ChevronDown className="h-5 w-5 transition group-open:rotate-180" aria-hidden /></summary><p className="mt-3 text-slate-600 dark:text-slate-300" id={`faq-${i}`}>{a}</p></details>)}</div>;
}

export function TestimonialCarousel() {
  const [active, setActive] = useState(0);
  return <div className="mx-auto mt-10 max-w-4xl"><motion.blockquote key={active} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} className="glass-card rounded-3xl p-8 text-center"><div className="mb-5 flex justify-center text-amber-400">{Array.from({length:5}).map((_,n)=><Star key={n} size={18} fill="currentColor" />)}</div><p className="text-xl font-semibold text-slate-800 dark:text-white">“{testimonials[active].quote}”</p><footer className="mt-5 text-sm font-bold text-brand-600">{testimonials[active].name} · {testimonials[active].role}</footer></motion.blockquote><div className="mt-5 flex justify-center gap-2" role="tablist" aria-label="Testimonials">{testimonials.map((t,i)=><button key={t.name} onClick={()=>setActive(i)} aria-label={`Show testimonial ${i+1}`} className={`h-3 rounded-full transition-all ${active===i?'w-9 bg-brand-500':'w-3 bg-slate-300 dark:bg-white/20'}`}/>)}</div></div>;
}
