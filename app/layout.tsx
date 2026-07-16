import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = { metadataBase: new URL('https://funngro-revamp.vercel.app'), title: { default: 'Funngro Website Revamp | Teen Talent Marketplace', template: '%s | Funngro Website Revamp' }, description: 'A modern platform where Indian teenagers earn from verified brand projects and companies hire skilled Gen Z talent.', openGraph: { type: 'website', siteName: 'Funngro Website Revamp', images: ['/og.svg'] }, twitter: { card: 'summary_large_image', creator: '@funngro' } };
export default function RootLayout({ children }: { children: React.ReactNode }) { const jsonLd = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Funngro Website Revamp', url: 'https://funngro-revamp.vercel.app', sameAs: ['https://www.linkedin.com/company/funngro'] }; return <html lang="en" suppressHydrationWarning><body><ThemeProvider><Navbar/><main>{children}</main><Footer/></ThemeProvider><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /></body></html>; }
