import type { Metadata } from 'next';
import { BlogPreview, SimpleHero } from '@/components/ProductSections';
export const metadata: Metadata={title:'Blog',description:'Funngro guides for teen earning, safe freelancing, brand research, and Gen Z hiring.',alternates:{canonical:'/blog'}};
export default function Page(){return <><SimpleHero eyebrow="Blog" title="Ideas for young talent and modern teams" text="Actionable guides, platform updates, and stories from the Funngro ecosystem."/><BlogPreview/></>}
