# BhavishyaMarg website — UX and psychology notes

## Design decisions
- **Cognitive load:** course options are grouped into pathways and categories instead of one uninterrupted list.
- **Chunking:** each pathway uses consistent fields: overview, duration, eligibility, useful skills, study routes and possible careers.
- **Progressive disclosure:** details are hidden until a student opens a pathway or category.
- **Recognition over recall:** clear labels and examples help students recognise options without memorising terminology.
- **Feedback:** search results update as students type; reflection activity responds to their selections.
- **User control:** students can open and close sections, change searches and change their reflection choices.
- **Accessibility:** semantic headings, keyboard focus styles, skip link, responsive navigation, text-size controls and reduced-motion support.
- **Plain language:** descriptions aim at Classes 9–12 and explain abbreviations where possible.

## Important safeguards
The interest activity is a reflection prompt, not a psychometric or aptitude test. It must not label a student or prescribe a career. Course examples and possible careers are informational only. Confirm recognition, eligibility, entrance requirements, duration, fees, admission dates and professional registration from official sources before publishing.

## Responsive measurements
The main content is capped at 1160 CSS pixels and uses fluid side gutters. Header logo is capped at 230px wide and 48px high on desktop, with smaller dimensions on mobile. Layout breakpoints are 980px and 680px. Typography uses fluid `clamp()` sizing.

## Deployment
This is a static website: HTML, CSS, JavaScript and image assets. It can be hosted on GitHub Pages, Netlify or another static host and accessed from different devices using the same public URL. A backend is not needed for the current informational features.
