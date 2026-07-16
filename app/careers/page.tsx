import type { Metadata } from 'next';
import { SimpleHero, IconGrid } from '@/components/ProductSections';
export const metadata: Metadata={title:'Careers',description:'Join Funngro to build safe earning infrastructure for India’s youth talent.',alternates:{canonical:'/careers'}};
export default function Page(){return <><SimpleHero eyebrow="Careers" title="Build the future of youth work" text="Join a mission-driven startup improving teen confidence, employability, and company access to Gen Z talent."/><IconGrid eyebrow="Open teams" title="Where you can contribute" items={['Product design','Engineering','Community ops','Customer success','Brand partnerships','Learning content']}/></>}
