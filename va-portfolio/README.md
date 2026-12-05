# Executive & Operations VA Portfolio

A responsive, single-page React portfolio designed for static hosting on GitHub Pages. All interactions run in the browser. There is no backend, database, authentication, server route, external API call, cookie, or local storage usage.

## Edit the portfolio content

Open `src/main.jsx` and edit the clearly commented `PORTFOLIO_DATA` object at the top. It contains the identity details, monogram, tagline, email, timezone, social links, color tokens, navigation, services, timeline, toolchain, quiz questions, support options, timezone options, and contact checklist. The portrait is intentionally an editable initials-based placeholder.

## Run locally

```bash
npm install
npm run dev
```

## Build for GitHub Pages

For a repository named `my-portfolio`, build with the repository path as the Vite base:

```bash
VITE_BASE=/my-portfolio/ npm run build
```

For a custom domain or a user/organization site published at the root, use:

```bash
npm run build
```

Publish the generated `dist` directory with GitHub Pages. The repository should use Node.js 20 or later for current Vite releases.

## Demo form behavior

The contact form validates in React state and displays a confirmation preview. It does not submit a network request and does not persist form data. Connect a form handler only if you intentionally choose to add one later.

## Motion and accessibility

Framer Motion powers page reveals, card hover lift, theme icon changes, mobile navigation, quiz transitions, progress, and form confirmation transitions. The stylesheet includes a reduced-motion preference fallback. Theme mode cycles Light, Dark, and System; the selected mode is held in React state only and is not persisted after refresh.
