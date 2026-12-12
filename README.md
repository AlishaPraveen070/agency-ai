# Agency AI

A modern digital marketing agency landing page built with React, Vite, and Tailwind CSS v4. Features a fully responsive layout with dark mode support.

## Tech Stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Manrope](https://fonts.google.com/specimen/Manrope) — Google Font

## Features

- Dark / Light theme toggle
- Responsive navbar with mobile menu
- Services section (Ads, Content, Marketing, Social)
- Portfolio / Our Work showcase
- Team members section
- Trusted by logos (Microsoft, Google, Airbnb, Zoom, Coinbase, Rakuten)
- Contact form section
- Social media links (Facebook, Twitter, Instagram, LinkedIn)

## Getting Started

### Prerequisites

- Node.js >= 18

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```
src/
├── assets/         # Images, icons, SVGs and asset exports
├── components/
│   └── Navbar.jsx  # Sticky responsive navbar with theme toggle
├── App.jsx         # Root component with theme state
└── index.css       # Global styles, Tailwind config, custom theme
```

## Theme

The app uses a class-based dark mode strategy via Tailwind CSS v4's `@custom-variant`. The `dark` class is toggled on the root `div` in `App.jsx` based on the theme state.

Custom brand color defined in `index.css`:

```css
@theme {
  --color-primary: #5044E5;
}
```
