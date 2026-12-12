# Review · 12 December 2026

## Production checks

Next.js static build, strict TypeScript, ESLint and the exported-site verifier passed. The generated QA.md gives page counts, exact link and asset counts, and compressed HTML estimates. The archive includes desktop and mobile browser captures.

## Responsive layout

Chromium rendered the homepage and a representative project page in frames at 320, 375, 390, 430, 768, 1024, 1440, 1920 and 2560 CSS pixels. The checks compared document scroll width with available client width, measured heading and action bounds and checked loaded image elements for missing dimensions. The final layout checks found no horizontal document overflow on the sampled views. The frames are simulated viewport sizes. They do not replace real-device, iOS, Firefox or Safari tests.

The archive, recruiter and résumé layouts were also checked over the same width range. Exercised the portrait selector, compact menu, project preview, curved orbit pause, exhibition detail and architecture, engineering journal, workflow demo, closing sphere controls, image carousel, image enlargement, Escape and all three PDF downloads. A simulated reduced-motion preference started the orbit paused. After the hydration fix the reduced-motion fixture logged no application errors.

## Accessibility and performance

Axe-core 4.14.1 ran in Chromium with WCAG 2.0 and 2.1 A and AA tags. No automated violations remained on the homepage, projects, recruiter or TalentOS case-study screens. The homepage reported 26 passing rules and 2 incomplete rules. The case study had 1 incomplete rule. These checks cover the rendered resting state and do not certify accessibility.

| Local desktop observation | Result |
| --- | --- |
| First contentful paint | 400 ms |
| Largest contentful paint | 400 ms |
| Layout shift sum before input | 0.00004 |

A temporary, local copy of the built page used PerformanceObserver in a desktop Chromium session. This was one unthrottled observation in a session with repeat visits. Caches may be warm. The figures are not public-host field data, Lighthouse scores or a guarantee for phones. INP, a full Lighthouse score and physical-device coverage remain unmeasured.

## Link review

The profile and public project URLs were cross-checked against the supplied materials and available public pages. The résumé links for the TalentOS, Gov Exam and TradeMind repositories returned 404, so the demos are used. The Tender demo did not progress past the hosting startup screen. The corresponding public repository is linked. MockMate can be slow on first load. Gov Exam asks for a Google login. No account login or email transmission was performed.

The source archive excludes the QA instrumentation and the unfiltered original screenshot dump. No secret keys are needed.

