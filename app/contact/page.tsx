import type { Metadata } from 'next';
import { ContactForm, FAQ } from '@/components/Sections';
import { ContactInfo, SimpleHero } from '@/components/ProductSections';
export const metadata: Metadata={title:'Contact',description:'Contact Funngro for support, partnerships, hiring teen talent, or app questions.',alternates:{canonical:'/contact'}};
export default function Page(){return <><SimpleHero eyebrow="Contact" title="Talk to Funngro" text="Questions about projects, hiring, safety, or partnerships? Send a note and our team will respond."/><ContactForm/><ContactInfo/><FAQ/></>}
