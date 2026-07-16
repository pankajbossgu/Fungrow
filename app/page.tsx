import type { Metadata } from 'next';
import { CTA, FAQ, FeatureGrid, Hero, Logos, Stats, Steps, Testimonials } from '@/components/Sections';
const title = 'Earn Real Money with India’s Biggest Brands';
const description = 'Discover verified teen projects, brand campaigns, skill-building work, safe payouts, and managed hiring for Gen Z talent.';
export const metadata: Metadata = { title, description, keywords: ['Funngro', 'teen jobs India', 'Gen Z talent', 'student earning', 'brand projects'], alternates: { canonical: '/' }, openGraph: { title, description, url: '/', images: ['/og.svg'] }, twitter: { card: 'summary_large_image', title, description, images: ['/og.svg'] } };
export default function Home() { return <><Hero eyebrow="India’s youth talent launchpad" title="Earn Real Money with India's Biggest Brands" text="Funngro connects skilled teenagers with verified companies for content, design, research, testing, and technology projects."/><Stats/><Logos/><FeatureGrid/><Steps/><Testimonials/><FAQ/><CTA/></>; }
