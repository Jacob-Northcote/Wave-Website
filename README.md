# Northcote Media Landing Page

A modern, dark-themed landing page for Northcote Media built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 Dark mode aesthetic with neon cyan accents
- ✨ Glassmorphism card effects
- 📱 Fully responsive design
- 🎯 Hero section with radial glow effect
- 💼 Services grid with hover effects
- 💰 Pricing section with highlighted plans
- 📞 Footer with contact information

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles with grid background
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main landing page
├── components/
│   ├── Hero.tsx             # Hero section with CTA buttons
│   ├── ServiceCard.tsx      # Reusable service card component
│   ├── Services.tsx         # Services grid section
│   ├── PricingCard.tsx      # Reusable pricing card component
│   ├── Pricing.tsx          # Pricing section
│   └── Footer.tsx           # Footer with links and contact info
├── tailwind.config.js       # Tailwind configuration with brand colors
├── next.config.js           # Next.js configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## Customization

### Brand Colors

Edit `tailwind.config.js` to customize the brand colors:

```js
colors: {
  brand: {
    cyan: '#00E5FF',
    dark: '#050505',
    card: '#0A0A0A',
  }
}
```

### Services & Pricing

Update the data arrays in `components/Services.tsx` and `components/Pricing.tsx` to modify the services and pricing plans.

## Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
