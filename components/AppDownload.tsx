'use client';

import { Apple, Check, Copy, Play, QrCode, Share2 } from 'lucide-react';
import { useState } from 'react';

export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.wishbanc.funngro';

export function StoreButtons() {
  return <div className="flex flex-col gap-3 sm:flex-row"><a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="focus-ring group inline-flex items-center gap-3 rounded-2xl bg-slate-950 px-5 py-3 text-left text-white shadow-soft transition hover:-translate-y-1 hover:shadow-glow dark:bg-white dark:text-slate-950" aria-label="Get Funngro on Google Play"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 dark:bg-slate-950/10"><Play aria-hidden className="fill-brand-400 text-brand-400"/></span><span><span className="block text-xs font-bold uppercase tracking-wider opacity-80">Get it on</span><span className="block text-lg font-black leading-5">Google Play</span></span></a><button disabled className="inline-flex cursor-not-allowed items-center gap-3 rounded-2xl border border-slate-200 bg-slate-100 px-5 py-3 text-left text-slate-500 dark:border-white/10 dark:bg-white/10 dark:text-slate-400" aria-label="App Store coming soon"><Apple aria-hidden/><span><span className="block text-xs font-bold uppercase tracking-wider opacity-80">App Store</span><span className="block font-black">Coming Soon</span></span></button></div>;
}

export function QRPlaceholder() {
  const cells = [1,1,1,0,1,0,1,1,1,1,0,1,0,0,1,1,0,1,1,1,1,0,1,1,1,0,1,0,1,0,0,1,0,1,0,1,1,0,1,1,1,0,1,0,1,0,1,1,1];
  return <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="glass-card flex aspect-square w-44 flex-col items-center justify-center rounded-3xl p-4 text-slate-950 transition hover:-translate-y-1 dark:text-white" aria-label="QR-style app download card linking to Google Play"><div className="grid grid-cols-7 gap-1 rounded-2xl bg-white p-3 shadow-inner dark:bg-slate-900">{cells.map((filled,i)=><span key={i} className={`h-3.5 w-3.5 rounded-[3px] ${filled?'bg-slate-950 dark:bg-white':'bg-brand-100 dark:bg-brand-500/20'}`} />)}</div><span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand-600"><QrCode size={14}/> Scan to download</span></a>;
}

export function AppActions() {
  const [copied, setCopied] = useState(false);
  async function copyLink() { await navigator.clipboard?.writeText(PLAY_STORE_URL); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
  async function shareApp() { if (navigator.share) await navigator.share({ title: 'Download Funngro', text: 'Start teen freelancing and earn online with Funngro.', url: PLAY_STORE_URL }); else await copyLink(); }
  return <div className="mt-4 flex flex-wrap gap-3"><button onClick={copyLink} className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20">{copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? 'Copied' : 'Copy Link'}</button><button onClick={shareApp} className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"><Share2 size={16}/> Share App</button></div>;
}

export function AppDownloadPanel({ title='Download the Funngro App', text='Find teen jobs, internships for students, paid projects, wallet updates, certificates, and safe youth employment workflows from your phone.' }: { title?: string; text?: string }) {
  return <section className="container-pad py-16"><div className="relative grid items-center gap-8 overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-emerald-950 to-brand-600 p-8 text-white shadow-glow md:grid-cols-[1fr_auto]"><div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-lime-300/20 blur-3xl"/><div className="relative"><p className="font-bold uppercase tracking-[.25em] text-brand-200">Mobile first</p><h2 className="mt-3 text-3xl font-black sm:text-5xl">{title}</h2><p className="mt-4 max-w-2xl text-white/80">{text}</p><div className="mt-7"><StoreButtons /></div><AppActions /></div><QRPlaceholder /></div></section>;
}
