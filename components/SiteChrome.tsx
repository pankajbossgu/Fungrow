'use client';
import { useEffect, useState } from 'react';
import { ArrowUp, Cookie } from 'lucide-react';

export function SiteChrome(){
  const [showTop,setShowTop]=useState(false); const [cookies,setCookies]=useState(false);
  useEffect(()=>{setCookies(localStorage.getItem('funngro-cookies')!=='ok'); const on=()=>setShowTop(scrollY>500); on(); addEventListener('scroll',on,{passive:true}); return()=>removeEventListener('scroll',on)},[]);
  return <><button onClick={()=>scrollTo({top:0,behavior:'smooth'})} className={`focus-ring fixed bottom-5 right-5 z-40 rounded-full bg-brand-500 p-3 text-white shadow-glow transition ${showTop?'translate-y-0 opacity-100':'translate-y-10 opacity-0'}`} aria-label="Scroll to top"><ArrowUp/></button>{cookies&&<div className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-white/10 dark:bg-slate-950"><div className="flex flex-col gap-4 sm:flex-row sm:items-center"><Cookie className="text-brand-500"/><p className="flex-1 text-sm text-slate-600 dark:text-slate-300">We use essential cookies and privacy-friendly analytics to improve the Funngro experience.</p><button onClick={()=>{localStorage.setItem('funngro-cookies','ok');setCookies(false)}} className="focus-ring rounded-full bg-brand-500 px-5 py-2 font-bold text-white">Accept</button></div></div>}</>;
}
