import type { Metadata } from 'next';
import { CTA, FAQ, FeatureGrid, Hero, Logos, Stats, Steps, Testimonials } from '@/components/Sections';
import { AppDownloadPanel } from '@/components/AppDownload';
import { BlogPreview, CommunityNewsletter, MediaSection, VideoPreview } from '@/components/ProductSections';
const title = 'Funngro: Teen Jobs, Student Freelancing & Earn Money Online';
const description = 'Find teen jobs, teen freelancing projects, student jobs, internships for students, and youth employment in India while companies hire verified teen talent.';
export const metadata: Metadata = { title, description, keywords: ['Funngro', 'teen jobs India', 'Gen Z talent', 'student earning', 'brand projects'], alternates: { canonical: '/' }, openGraph: { title, description, url: '/', images: ['/og.svg'] }, twitter: { card: 'summary_large_image', title, description, images: ['/og.svg'] } };
export default function Home() { return <><Hero eyebrow="India’s youth talent launchpad" title="Earn Real Money with India's Biggest Brands" text="Funngro connects skilled teenagers with verified companies for content, design, research, testing, and technology projects."/><AppDownloadPanel/><Stats/><MediaSection/><Logos/><FeatureGrid/><Steps/><VideoPreview/><CommunityNewsletter/><BlogPreview/><Testimonials/><FAQ/><CTA/></>; }
