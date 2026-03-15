# Alokraj Ahire — AI Engineer Portfolio

A futuristic personal portfolio website built as a modern AI product interface.

## Tech Stack

| Layer | Library |
|-------|---------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Animations | Framer Motion + GSAP |
| Canvas / 3D | HTML5 Canvas |
| Icons | Lucide React |
| Command Palette | cmdk |
| Fonts | Inter + Space Grotesk |
| Deployment | Vercel |

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Install dependencies
```bash
npm install
```

### Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### Build for production
```bash
npm run build
npm run start
```

## Project Structure

```
portfolio/
├── app/
│   ├── globals.css       # Design system, neon variables, CMDK styles
│   ├── layout.tsx        # Root layout with font imports
│   └── page.tsx          # Main page — section order
├── components/
│   ├── Background.tsx    # Canvas particle system + grid overlay
│   ├── Navbar.tsx        # Floating glass navbar (hide on scroll down)
│   ├── Hero.tsx          # Hero with glowing photo card
│   ├── AINetworkOrb.tsx  # Orbital node animation behind photo
│   ├── About.tsx         # Story + animated stat cards
│   ├── Projects.tsx      # 3D tilt project cards
│   ├── Experience.tsx    # Animated timeline
│   ├── Achievements.tsx  # Floating award cards
│   ├── TechStack.tsx     # Tech cards with skill bars
│   ├── AIBrain.tsx       # Interactive neural hub centerpiece
│   ├── CommandPalette.tsx # Ctrl+K command palette
│   └── Contact.tsx       # CTA + contact links
├── public/
│   └── profile.jpg       # Your profile photo (add manually)
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Adding Your Profile Photo

Copy your photo to:
```
public/profile.jpg
```

## Deploy to Vercel

```bash
npx vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deploys.
