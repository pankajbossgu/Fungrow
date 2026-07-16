'use client';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) { return <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .55, delay }}>{children}</motion.div>; }
export function Loader() { return <motion.div aria-hidden className="h-2 w-28 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"><motion.div className="h-full w-12 rounded-full bg-brand-500" animate={{ x: [-48, 112] }} transition={{ repeat: Infinity, duration: 1.25, ease: 'easeInOut' }} /></motion.div>; }
