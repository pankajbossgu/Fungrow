import type { Metadata } from 'next';
import { AppDownloadPanel } from '@/components/AppDownload';
import { AppScreensCarousel, IconGrid, SimpleHero } from '@/components/ProductSections';
import { FAQ } from '@/components/Sections';
export const metadata: Metadata={title:'Download App',description:'Download the Funngro app for teen projects, earnings, missions, and portfolios.',alternates:{canonical:'/download'}};
export default function Page(){return <><SimpleHero eyebrow="Download" title="Funngro in your pocket" text="Apply to missions, submit work, track wallet payouts, and grow your portfolio from a mobile-first product."/><AppScreensCarousel/><IconGrid eyebrow="Features" title="Built for action" items={['Verified project feed','QR app download','Wallet tracking','Portfolio proof','Skill badges','Safe messaging','Mission reminders','Referral rewards']}/><AppDownloadPanel/><FAQ/></>}
