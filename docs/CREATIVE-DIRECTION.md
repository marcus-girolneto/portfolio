# Creative direction

The site serves recruiters and companies looking for a contractor. Marcus is the subject: the industries he has worked in come first, then results, experience, projects, skills and one contact form.

- Look: near-black ground, one neutral palette, Inter, hairline rules and very large type. The portrait is the only photograph.
- Signature: a 3D network of Marcus's career. Every point is a real field, employer, product or technology from `src/content/career-graph.ts`; the headline and the scroll position choose which field it turns to. No decorative labels.
- Projects: each has a drawing of its mechanism in `src/components/project-figure.tsx`. No product screenshots, by Marcus's decision.
- Motion: the network has a pause button, and reduced motion shows everything still.
- Copy: plain statements that the resume or a public source supports. No slogans.

Content lives in `src/content`. English strings are the translation keys, so changing one means updating the five catalogs in `src/content/locales`.
