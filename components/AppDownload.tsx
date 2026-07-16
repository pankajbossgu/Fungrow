import { Apple, Play, QrCode } from 'lucide-react';

export function StoreButtons() {
  return <div className="flex flex-col gap-3 sm:flex-row"><a href="https://play.google.com/store" className="focus-ring inline-flex items-center gap-3 rounded-2xl bg-slate-950 px-5 py-3 text-left text-white shadow-soft transition hover:-translate-y-1 dark:bg-white dark:text-slate-950" aria-label="Get Funngro on Google Play"><Play aria-hidden/><span><span className="block text-xs opacity-80">GET IT ON</span><span className="block font-black">Google Play</span></span></a><button disabled className="inline-flex cursor-not-allowed items-center gap-3 rounded-2xl border border-slate-200 bg-slate-100 px-5 py-3 text-left text-slate-500 dark:border-white/10 dark:bg-white/10 dark:text-slate-400" aria-label="App Store coming soon"><Apple aria-hidden/><span><span className="block text-xs opacity-80">App Store</span><span className="block font-black">Coming Soon</span></span></button></div>;
}

export function QRPlaceholder() {
  return <div className="glass-card flex aspect-square w-40 items-center justify-center rounded-3xl p-4" aria-label="QR code placeholder for app download"><div className="grid grid-cols-3 gap-2 rounded-2xl bg-white p-3 dark:bg-slate-900">{Array.from({length:9}).map((_,i)=><span key={i} className={`h-8 w-8 rounded-md ${[0,2,4,6,8].includes(i)?'bg-slate-950 dark:bg-white':'bg-brand-200 dark:bg-brand-500/40'}`} />)}</div><QrCode className="sr-only" /></div>;
}

export function AppDownloadPanel({ title='Download the Funngro App', text='Find projects, track earnings, submit work, and build a verified portfolio from your phone.' }: { title?: string; text?: string }) {
  return <section className="container-pad py-16"><div className="grid items-center gap-8 overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-emerald-950 to-brand-600 p-8 text-white shadow-glow md:grid-cols-[1fr_auto]"><div><p className="font-bold uppercase tracking-[.25em] text-brand-200">Mobile first</p><h2 className="mt-3 text-3xl font-black sm:text-5xl">{title}</h2><p className="mt-4 max-w-2xl text-white/80">{text}</p><div className="mt-7"><StoreButtons /></div></div><QRPlaceholder /></div></section>;
}
