# 🍽️ Premium Restaurant

> A luxurious, immersive single-page landing site for a fine dining restaurant, built to present culinary excellence, elegant dining spaces, and signature dishes with high-performance animations. Powered by Next.js 15 and Tailwind CSS v4.

---

## 🚀 Badges & Technologies

![Next.js](https://img.shields.io/badge/next.js-v15.5.18-%23000000.svg?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/react-v19.1.0-%23202327.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-v4.0.0--beta-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-v5.0.0-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-v3.15.0-green.svg?style=for-the-badge&logo=greensock&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-v12.40.0-%23FF007F.svg?style=for-the-badge&logo=framer&logoColor=white)
![Lenis](https://img.shields.io/badge/Smooth_Scroll-Lenis-orange?style=for-the-badge)

---

## ✨ Features

- **🎬 Video Overlay Hero:** Immersive looping stock video of plate preparation and luxury dining rooms set as a background wrapper.
- **✨ GSAP Scroll Trigger Animations:** Smooth scroll transitions, text characters split entry, and image parallax drifts.
- **🥩 Signature Dishes Showcase:** Display cards detailing gourmet highlights, descriptions, prices, and premium illustrations.
- **🍷 Ambience & Interior Gallery:** Visually striking section highlighting private dining layouts, seating arrangements, and lighting setups.
- **📖 Digital Menu Sections:** Multi-tab layout separating appetizers, mains, desserts, and wine collections.
- **👨‍🍳 Chef's Selection & Bio:** Dedicated showcase card about culinary head masters, details of kitchen principles, and values.
- **💬 Reviews & Testimonials Carousel:** Touch-swipe reviews slider featuring culinary critics and guest feedback.
- **🟢 WhatsApp Table Inquiry:** Quick floating action link letting customers book reservations or ask details instantly.

---

## 🛠️ Tech Stack & Key Libraries

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Core Framework** | [Next.js 15 (App Router)](https://nextjs.org/) | Optimized server routing and rendering pipelines. |
| **Library** | [React 19](https://react.dev/) | Component layout structures. |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) & `@tailwindcss/postcss` | Next-generation style compiler, obsidian color tokens, and custom gradients. |
| **Animations** | [GSAP](https://greensock.com/) & [Framer Motion](https://www.framer.com/motion/) | Dual layout orchestration, page entrances, and scroll-bound animations. |
| **Scroller** | [Lenis](https://lenis.darkroom.engineering/) | Smooth inertial custom scrolling. |
| **DatePicker** | [React Day Picker](https://react-day-picker.js.org/) & `date-fns` | Specialized calendar grid for consultation scheduling. |
| **Sliders** | [Swiper](https://swiperjs.com/) | Touch-responsive coverflow testimonial sliders. |

---

## 📂 Project Structure

```text
restrurent/
├── src/                  # Main source folder
│   ├── app/              # Next.js App Router root
│   │   ├── globals.css   # Color maps, custom dark layout variables
│   │   ├── layout.tsx    # HTML wrapper configuring metadata
│   │   └── page.tsx      # Main layout arranging single page sections
│   ├── components/       # Custom React Components
│   │   ├── ui/           # Basic UI components (Dialog, Tabs, Dropdowns)
│   │   ├── home/         # Core sections (Hero, Signature, Ambience, VideoShowcase)
│   │   ├── layout/       # Global shell headers (Navbar, Footer)
│   │   ├── sections/     # Core content sections (About, Menu, Chef, Reviews, Gallery, Contact)
│   │   └── shared/       # Shared assets (WhatsappButton, ScrollToTop)
│   ├── data/             # Datasets & static menu objects
│   ├── hooks/            # Custom hooks
│   ├── lib/              # Shared library tools
│   └── types/            # TypeScript schemas
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (version `18+` recommended).

### Installation

Clone the repository and install all dependencies:

```bash
# Install dependencies
npm install
```

### Running Locally

To spin up the development server:

```bash
# Run with Turbopack dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to experience the Restaurant site.

### Build and Production

To build the application for production:

```bash
# Build with Turbopack compiler
npm run build
```

To run the built production bundle:

```bash
npm run start
```
