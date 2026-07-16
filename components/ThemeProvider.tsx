'use client';
import { createContext, useContext, useEffect, useState } from 'react';
const ThemeContext = createContext({ dark: false, toggle: () => {} });
export function ThemeProvider({ children }: { children: React.ReactNode }) { const [dark, setDark] = useState(false); useEffect(() => { const saved = localStorage.getItem('theme'); const enabled = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; setDark(enabled); document.documentElement.classList.toggle('dark', enabled); }, []); const toggle = () => setDark((v) => { const next = !v; document.documentElement.classList.toggle('dark', next); localStorage.setItem('theme', next ? 'dark' : 'light'); return next; }); return <ThemeContext.Provider value={{ dark, toggle }}>{children}</ThemeContext.Provider>; }
export const useTheme = () => useContext(ThemeContext);
