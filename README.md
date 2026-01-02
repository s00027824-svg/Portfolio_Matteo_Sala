# Personal Portfolio

Single-page portfolio built with HTML, CSS, and vanilla JavaScript. It highlights education, work experience, skills, a featured project, and contact links with an optional contact form (client-side only).

## Preview
Open `index.html` in a browser. No build step required.

## Features
- Responsive layout (mobile-first) with CSS Grid and Flexbox
- Sticky header with hamburger menu on mobile
- Smooth scrolling for internal links
- Dark theme via CSS custom properties
- Resume cards (Education, Work experience, Skills) and a featured project
- Contact section with social links and a client-side validated form
- Accessibility basics: semantic HTML, focus states, labels/aria-live, alt text, meta description

## Structure
- `index.html` — page markup and content sections (Home, About, Resume, Contact)
- `css/style.css` — theme, layout, components, responsiveness
- `js/main.js` — nav toggle, smooth scroll, form validation
- `assets/` — images and icons

## Notes
- The contact form is client-side only (no backend). Messages are not sent; the form shows validation feedback.
- External links open in a new tab.

## Accessibility & SEO
- `lang="en"`, meta charset/viewport/description set
- Semantic headings (h1 then section h2)
- Alt text on images; labels tied to inputs;
- Keyboard-friendly focus states on interactive elements

## Responsive behavior
- Base: single-column layout
- `@media (min-width: 720px)`: grids expand to 2–3 columns; mobile nav toggle hides on desktop

## Tech stack
- HTML5
- CSS3 (Grid, Flexbox, custom properties)
- JavaScript (vanilla)

## Customization
- Colors and spacing: tweak CSS variables in `:root`
- Content: edit text in `index.html`
- Interactions: adjust or extend in `js/main.js`
