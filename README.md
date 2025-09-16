## Search Results UI – React + Vite

Recreation of the animated search interface inspired by Dribbble (design by Shuma87). Built with React, Vite, and Framer Motion without any component libraries.

### Tech
- React 19, Vite 7
- Framer Motion for animations
- Plain CSS for styling (no UI libs)

### Getting started
1. Install dependencies:
```
npm install
```
2. Run the dev server:
```
npm run dev
```
3. Open the URL from the terminal (usually `http://localhost:5173`).

### Build
```
npm run build
npm run preview
```

### Features
- Animated search bar with clear and voice icons
- Filter chips with animated underline
- Staggered, hover-elevating result cards
- Debounced fuzzy search over local JSON
- Loading skeletons and empty state
- Keyboard navigation: Arrow Up/Down to move, Enter to open, Esc to reset
- Accessible labels and focus outlines

### Deploy
Any static host works (Netlify, Vercel, GitHub Pages):
- Build the app with `npm run build` (outputs to `dist/`).
- Upload `dist/` to your host or connect the repo for continuous deploys.

### Loom walkthrough
Record a short walkthrough covering:
- Design matching choices (colors, spacing, motion)
- Component breakdown and animation variants
- Accessibility and keyboard support
- How to run and deploy
