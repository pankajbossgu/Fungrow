# Funngro SEO Audit Report

**Prepared for:** Funngro  
**Website reviewed:** `https://funngro-revamp.vercel.app`  
**Audit date:** July 16, 2026  
**Audit scope:** Next.js application metadata, technical SEO foundations, on-page structure, performance readiness, accessibility signals, and future optimization opportunities.

---

## 1. Executive Summary

Funngro has a strong SEO foundation for a modern marketing website. The site already implements Next.js metadata, canonical URLs, Open Graph and Twitter Card metadata, dynamic `robots.txt`, dynamic `sitemap.xml`, and multiple JSON-LD structured data blocks. The content strategy is clearly segmented around teen users, companies, app downloads, trust, legal pages, and educational blog content.

The current implementation is best positioned for branded search, teen earning intent, Gen Z talent hiring intent, and app acquisition journeys. The main opportunity is to move from a solid technical baseline to a deeper organic growth engine by expanding page-specific metadata, strengthening structured data per route, improving content depth, validating accessibility at runtime, and measuring Core Web Vitals using production data.

### Overall SEO Health Snapshot

| Area | Status | Consultant Assessment |
|---|---:|---|
| Technical SEO | Strong | Core metadata, sitemap, robots, canonical tags, and social previews are present. |
| On-Page SEO | Good | Clear H1/H2 hierarchy and keyword-aligned page themes; content depth can be expanded. |
| Performance | Good | Lightweight SVG/social asset strategy and static route structure help; animations should be monitored. |
| Accessibility | Good | ARIA labels and focus states are visible in key components; needs automated and manual validation. |
| Content Growth | Moderate | Blog exists, but organic visibility will depend on richer, keyword-targeted articles and internal links. |
| Conversion SEO | Strong | CTAs and user journeys are clear for teens, companies, and app downloads. |

### Priority Recommendations

| Priority | Recommendation | Expected SEO Impact |
|---:|---|---|
| P1 | Add route-specific structured data for key pages such as Teen, Company, Blog, Download, and Contact. | Higher rich-result eligibility and clearer entity understanding. |
| P1 | Expand blog into topic clusters around teen earning, safe freelancing, portfolio building, Gen Z research, and youth marketing. | Increased non-branded organic traffic. |
| P1 | Run Lighthouse and Core Web Vitals audits against production URLs after deployment. | Confirms real performance, accessibility, and SEO scores. |
| P2 | Add unique Open Graph image variants for major landing pages. | Better share previews and click-through rates from social surfaces. |
| P2 | Improve internal linking with contextual links between related page sections and blog content. | Better crawl paths and topical authority. |
| P3 | Add image assets with descriptive alt text when replacing placeholders or decorative blocks. | Better image SEO and accessibility. |

---

## 2. Technical SEO

### Meta Titles

The application uses a global title template and several page-level metadata exports. This is a strong implementation pattern because it provides brand consistency while allowing individual pages to target specific search intent.

| Page / Route | Current Title Strategy | Assessment | Recommendation |
|---|---|---|---|
| Home `/` | Keyword-led title focused on earning money with brands | Strong | Keep concise and benefit-driven; test CTR in Search Console. |
| Teen `/teen` | Targets teen projects, earnings, and career skills | Strong | Consider adding “India” if search data confirms geographic intent. |
| Company `/company` | Targets managed teen talent and brand growth | Strong | Consider variants around “Gen Z talent” and “youth research.” |
| Download `/download` | App download focused | Good | Include platform intent such as “Android App” if applicable. |
| Blog `/blog` | Broad content hub title | Good | Add keyword-rich category landing pages as blog grows. |
| Legal pages | Functional titles | Good | Suitable for trust and compliance pages. |

**Best-practice target:** Keep most titles between 45–60 characters, place the primary keyword early, and ensure each indexable route has a unique title.

### Meta Descriptions

Page-level descriptions are present and aligned with each route’s purpose. The descriptions are concise and conversion-oriented.

| Page Type | Current Quality | Recommendation |
|---|---|---|
| Landing pages | Strong | Include primary benefit, audience, and action where possible. |
| Blog hub | Good | Add richer descriptions once content categories exist. |
| Legal pages | Appropriate | Keep clear and trust-oriented. |
| Contact page | Good | Mention support, hiring, partnerships, and app questions. |

**Best-practice target:** 140–160 characters where possible, written as ad copy, with no duplication across major pages.

### Canonical URLs

Canonical URL configuration is present in global and page-level metadata. This helps consolidate ranking signals and prevent duplicate indexing issues.

| Route Group | Canonical Status | Risk Level |
|---|---|---:|
| Home | Present | Low |
| Landing pages | Present | Low |
| Blog | Present | Low |
| Legal pages | Present | Low |

**Recommendation:** Continue setting explicit canonicals for every new route, especially future blog posts, campaign pages, and localized pages.

### Robots.txt

The application defines a dynamic `robots.txt` with broad crawl access and an `/api/` disallow rule. This is appropriate for a public marketing website.

| Directive | Assessment |
|---|---|
| `User-agent: *` | Correct for broad crawler access. |
| `Allow: /` | Supports full public crawlability. |
| `Disallow: /api/` | Appropriate to keep API endpoints out of search indexes. |
| Sitemap reference | Present and points to the production sitemap. |
| Host directive | Present. |

**Recommendation:** If staging or preview deployments become public, ensure they are noindexed or blocked to prevent duplicate environments from being indexed.

### Sitemap.xml

The sitemap includes core marketing, legal, contact, careers, and blog routes with `lastModified`, `changeFrequency`, and `priority` values. This gives crawlers a clear discovery map.

| Sitemap Element | Status | Recommendation |
|---|---|---|
| Static route coverage | Good | Add all future blog posts and campaign pages automatically. |
| Last modified date | Present | Use content update timestamps when a CMS is introduced. |
| Priority values | Present | Keep home and download as high-priority conversion pages. |
| Change frequency | Weekly | Suitable for marketing pages; blog posts may vary. |

### Structured Data

The site currently includes Organization, WebSite, MobileApplication, BreadcrumbList, and FAQPage JSON-LD. This is a strong baseline for entity recognition and potential rich enhancements.

| Schema Type | Current Use | Assessment | Recommendation |
|---|---|---|---|
| Organization | Brand entity and social profiles | Strong | Add official logo dimensions if using raster logo later. |
| WebSite | Site identity and search action | Good | Ensure search action maps to a real search route before relying on it. |
| MobileApplication | App positioning | Good | Add app store URL, aggregate rating, and screenshots when available. |
| BreadcrumbList | Basic home breadcrumb | Moderate | Generate page-specific breadcrumbs per route. |
| FAQPage | Common safety/company FAQs | Good | Ensure visible FAQ content matches schema content. |

### Open Graph

Open Graph metadata is configured globally and on key routes. The site uses `/og.svg` as the social preview image.

| OG Element | Status | Recommendation |
|---|---|---|
| `og:type` | Present globally | Keep as `website` for top-level pages. |
| `og:site_name` | Present | Good brand signal. |
| `og:url` | Present | Keep route-specific URLs. |
| `og:image` | Present | Add route-specific images for Teen, Company, and Download pages. |
| `og:title` / `og:description` | Present on major pages | Continue for all future routes. |

### Twitter Cards

Twitter Card metadata uses `summary_large_image`, which is appropriate for a modern marketing site.

| Twitter Element | Status | Recommendation |
|---|---|---|
| Card type | Strong | `summary_large_image` is preferred for shareability. |
| Creator | Present globally | Confirm handle accuracy. |
| Images | Present | Add unique images for campaign-specific pages. |

### Mobile Friendliness

The site appears mobile-first, with responsive Tailwind classes, flexible grids, mobile app panels, and touch-friendly buttons.

| Mobile Factor | Assessment |
|---|---|
| Responsive layout | Strong use of responsive grid and spacing classes. |
| Tap targets | Buttons and links generally appear large enough. |
| Mobile app CTAs | Strong alignment with business goals. |
| Horizontal carousel | Useful, but should be tested for keyboard and screen-reader usability. |

**Recommendation:** Validate with Lighthouse mobile mode and real device testing for viewport overflow, tap target spacing, sticky elements, and cookie banner behavior.

### Core Web Vitals

Expected Core Web Vitals should be favorable because the app uses a modern framework, static pages, concise assets, and SVG-based social imagery. However, client-side animation and hydration should be monitored.

| Metric | Target | Expected Status | Notes |
|---|---:|---|---|
| LCP | < 2.5s | Likely Good | Monitor hero sections and font loading. |
| INP | < 200ms | Likely Good | Watch animation-heavy interactions and carousels. |
| CLS | < 0.1 | Likely Good | Ensure dynamic cookie banner and loading states do not shift content. |
| TTFB | < 800ms | Likely Good | Depends on hosting, caching, and deployment region. |

---

## 3. On-Page SEO

### Heading Structure

The pages use clear hero-level H1 elements and section-level H2/H3 headings. This creates a logical hierarchy for crawlers and users.

| Element | Assessment | Recommendation |
|---|---|---|
| H1 | Present on primary pages | Maintain exactly one primary H1 per page. |
| H2 | Used for major page sections | Good for scanability and keyword context. |
| H3 | Used for cards and subtopics | Good supporting structure. |
| Reusable sections | Strong consistency | Ensure reused headings remain semantically appropriate per route. |

### Keyword Usage

The site targets commercially relevant keyword themes:

| Audience | Primary Keyword Themes | Suggested Expansion |
|---|---|---|
| Teens | teen earning app, student projects, career skills, teen portfolio | safe online jobs for teens in India, paid projects for students, teen freelancing app |
| Companies | hire teen talent, Gen Z research, youth insights, campus marketing | Gen Z consumer research, youth marketing agency alternative, student creator campaigns |
| Parents / Trust | safe teen projects, verified briefs, milestone payouts | safe earning app for teenagers, parent-approved teen work platform |
| App users | download Funngro app, project feed, wallet tracking | teen earning app Android, student work app India |

**Recommendation:** Build dedicated content clusters for each high-intent theme instead of relying only on landing page copy.

### Internal Linking

The site has strong navigational links through the navbar, footer, CTAs, and page sections. Internal linking can be strengthened by adding contextual links inside body copy and blog articles.

| Link Type | Current Strength | Recommendation |
|---|---|---|
| Main navigation | Strong | Keep Teen, Company, Download, Blog, Contact easy to reach. |
| Footer links | Strong | Good for crawl discovery and trust pages. |
| CTA links | Strong | Clear conversion paths. |
| Contextual links | Moderate | Add descriptive links from blog articles to related landing pages. |
| Breadcrumbs | Moderate | Add visible breadcrumbs for blog posts and deeper pages. |

### Image Alt Text

The current application relies heavily on icons, CSS visuals, placeholders, and SVG assets. Decorative icons use `aria-hidden` in several places, while functional elements have ARIA labels.

| Asset Type | Assessment | Recommendation |
|---|---|---|
| Icons | Mostly decorative and acceptable | Keep decorative icons hidden from assistive technology. |
| OG image | Has descriptive metadata alt | Good. |
| Placeholder visuals | Acceptable for prototype | Replace with real images and descriptive alt text. |
| Future screenshots | Needs planning | Add specific alt text such as “Funngro wallet screen showing approved teen project payout.” |

### Semantic HTML

The application uses semantic sections, articles, forms, headings, links, buttons, footer, and main content wrappers. This is positive for accessibility and SEO.

| Semantic Element | Status | Recommendation |
|---|---|---|
| `<main>` | Present in root layout | Good. |
| `<section>` | Widely used | Good for page structure. |
| `<article>` | Used for cards/case studies | Good; use for standalone blog posts too. |
| `<footer>` | Present | Good. |
| Forms | Present with labels via `aria-label` | Consider visible labels for higher accessibility. |

---

## 4. Performance

### Expected Lighthouse Scores

These are estimated based on the codebase and should be validated with an actual production Lighthouse run.

| Lighthouse Category | Expected Score | Confidence | Notes |
|---|---:|---|---|
| Performance | 85–95 | Medium | Framer Motion and client hydration may affect mobile scores. |
| Accessibility | 90–98 | Medium | ARIA labels and focus states are present; contrast needs validation. |
| Best Practices | 90–100 | High | Modern Next.js stack and safe metadata patterns. |
| SEO | 95–100 | High | Metadata, sitemap, robots, canonicals, and social tags are present. |

### Optimization Techniques

| Technique | Current / Recommended | SEO Benefit |
|---|---|---|
| Static metadata | Current | Helps crawlers parse page intent reliably. |
| Dynamic sitemap | Current | Improves route discovery. |
| Dynamic robots | Current | Controls crawl behavior. |
| SVG social image | Current | Lightweight asset strategy. |
| Tailwind utility CSS | Current | Efficient styling if CSS output is purged correctly. |
| Component reuse | Current | Consistent UX and lower maintenance. |
| Route-level OG images | Recommended | Better CTR from social sharing. |
| Image optimization | Recommended | Required when real screenshots/photos are added. |
| Font optimization | Recommended | Protect LCP and CLS. |
| Bundle analysis | Recommended | Identify animation/client component cost. |
| Real-user monitoring | Recommended | Measure Core Web Vitals from actual visitors. |

---

## 5. Accessibility

### ARIA Labels

Several interactive controls and forms include ARIA labels, especially app store links, social links, form inputs, and utility buttons.

| Component Type | Current Status | Recommendation |
|---|---|---|
| Social links | ARIA labels present | Good. |
| Forms | ARIA labels present | Add visible labels for improved usability where space allows. |
| Icon-only buttons | ARIA labels present in key controls | Continue this pattern. |
| Decorative icons | Some use `aria-hidden` | Ensure all decorative icons follow this pattern. |

### Keyboard Navigation

The site uses links and native buttons, which is favorable for keyboard access. Focus-ring styling appears to be intentionally applied.

| Keyboard Factor | Assessment | Recommendation |
|---|---|---|
| Native controls | Strong | Continue using semantic buttons and links. |
| Focus states | Strong | Validate visible focus in light and dark mode. |
| Accordions/carousels | Needs validation | Confirm arrow/tab behavior and expanded state announcements. |
| Cookie banner | Needs validation | Ensure accept button is reachable and does not trap focus. |

### Color Contrast

The brand palette uses greens, teals, slate tones, gradients, and dark mode variants. Many combinations are likely compliant, but gradients and muted text should be tested.

| Area | Risk | Recommendation |
|---|---:|---|
| Body text on white/dark backgrounds | Low | Likely acceptable; validate with tooling. |
| Muted slate text | Medium | Check contrast against tinted backgrounds. |
| Gradient CTA sections | Medium | Confirm white text contrast across the full gradient. |
| Brand green text | Medium | Validate against light green backgrounds. |
| Disabled buttons | Low | Disabled state is clear, but avoid relying only on color. |

---

## 6. Recommendations

### Future SEO Improvements

| Priority | Recommendation | Implementation Notes |
|---:|---|---|
| P1 | Add production analytics and Search Console monitoring. | Track impressions, CTR, indexed pages, Core Web Vitals, and crawl issues. |
| P1 | Create SEO content clusters. | Build pillar pages and supporting blogs for teen earning, student projects, Gen Z research, and youth marketing. |
| P1 | Add route-specific structured data. | Use FAQPage only where FAQs are visible; add BreadcrumbList per route and Article schema for blogs. |
| P1 | Run Lighthouse CI before release. | Monitor performance, accessibility, best practices, and SEO regressions. |
| P2 | Add unique OG images by audience. | Teen, Company, Download, Careers, and Blog should have distinct share previews. |
| P2 | Strengthen internal links. | Add contextual links in page copy and blog posts using descriptive anchor text. |
| P2 | Add author, date, and category metadata to blog posts. | Improves E-E-A-T signals and content discoverability. |
| P2 | Improve visible form labels. | Supports accessibility and trust. |
| P3 | Add localized SEO pages if business strategy requires it. | Examples: teen projects in Mumbai, Delhi, Bengaluru, Pune, Hyderabad. |
| P3 | Add review/testimonial schema when eligible. | Only use if review content follows structured data guidelines and is visible on-page. |

### Suggested Content Roadmap

| Cluster | Example Content | Target Intent |
|---|---|---|
| Teen earning | “How teenagers can earn safely online in India” | Informational + conversion |
| Portfolio building | “How to build a student portfolio before college” | Informational |
| App adoption | “Best app for teen projects and payouts” | Commercial |
| Company hiring | “How brands can use Gen Z research before launch” | B2B informational |
| Youth marketing | “Campus marketing ideas for D2C brands” | B2B commercial |
| Safety/trust | “How Funngro protects teen contributors” | Trust-building |

---

## 7. SEO Checklist

### Technical SEO Checklist

| Item | Status | Notes |
|---|---:|---|
| Unique page titles | ✅ | Present across primary routes. |
| Unique meta descriptions | ✅ | Present across primary routes. |
| Canonical URLs | ✅ | Configured globally and per route. |
| Robots.txt | ✅ | Dynamic robots route exists. |
| Sitemap.xml | ✅ | Dynamic sitemap route exists. |
| Structured data | ✅ | Strong baseline JSON-LD present. |
| Open Graph tags | ✅ | Global and page-level implementation present. |
| Twitter Cards | ✅ | Summary large image configured. |
| Mobile responsive layout | ✅ | Responsive Tailwind patterns used. |
| Core Web Vitals monitoring | ⚠️ | Needs production measurement. |

### On-Page SEO Checklist

| Item | Status | Notes |
|---|---:|---|
| One clear H1 per page | ✅ | Hero components provide page-level H1s. |
| Logical H2/H3 structure | ✅ | Section components provide scannable hierarchy. |
| Primary keyword targeting | ✅ | Strong for teen and company landing pages. |
| Contextual internal links | ⚠️ | Good navigation; add more in body content and blogs. |
| Image alt text | ⚠️ | Mostly icons/placeholders now; plan for real assets. |
| Semantic HTML | ✅ | Uses `main`, `section`, `article`, `footer`, forms, buttons, and links. |

### Performance Checklist

| Item | Status | Notes |
|---|---:|---|
| Lightweight assets | ✅ | SVG and CSS-based visuals reduce image weight. |
| Responsive design | ✅ | Mobile-first classes are present. |
| Animation performance | ⚠️ | Framer Motion should be monitored on mobile. |
| Lighthouse validation | ⚠️ | Should be run against production. |
| Bundle analysis | ⚠️ | Recommended before major releases. |

### Accessibility Checklist

| Item | Status | Notes |
|---|---:|---|
| ARIA labels on key controls | ✅ | Present on forms, app links, social links, and utility buttons. |
| Keyboard-accessible controls | ✅ | Native links and buttons are used. |
| Visible focus states | ✅ | Focus-ring utility is applied in key places. |
| Color contrast validation | ⚠️ | Needs automated and manual verification. |
| Carousel/accordion accessibility | ⚠️ | Needs runtime keyboard and screen-reader testing. |

---

## Consultant Conclusion

Funngro’s website is technically well-prepared for organic visibility. The implementation already covers many high-value SEO fundamentals that are often missed in early-stage marketing sites. The next phase should focus on validation, content expansion, richer route-specific structured data, and continuous performance monitoring.

If Funngro consistently publishes high-quality content around teen earning, safe youth work, Gen Z research, and managed youth talent, the current technical foundation should support meaningful growth in non-branded organic search traffic.
