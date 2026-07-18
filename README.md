# Cygnus Studio — Brutalist Editorial Showroom

A premium, performance-engineered landing page and digital showroom built for **Cygnus Studio** — a creative design and development agency collective. 

The site utilizes a curated, high-contrast brutalist-editorial style layout optimized for lead generation, showcasing service tracks, transparent tier pricing, and instant communication channels.

---

## 💼 Portfolio & Showroom Scope

The landing page showcases Cygnus Studio's premium design philosophy and capabilities. The key sections explain the agency's tracks, workflows, and transparent value proposition:

### 🛠️ 1. Project Tracks & Service Pillars
Cygnus operates across two creative tracks displayed in the [Services](file:///d:/newbusiness/Landingpage/src/components/Services.jsx) block:
*   **Track 01: Website Architecture**:
    *   Bespoke custom React/Vite web apps, high-performance landing pages, and responsive e-commerce spaces.
    *   Optimized strictly for speed (under 1.5s LCP), clean DOM structure, and custom code integrations.
*   **Track 02: Creative Poster Design**:
    *   Premium print graphics, brand posters, identity assets, and corporate document outlines.
    *   Delivered as high-DPI vector layers and CMYK-ready print outputs.

### 📈 2. Project Flow & Milestones
Displays our logical, hand-coded execution timeline in the [Process](file:///d:/newbusiness/Landingpage/src/components/Process.jsx) block:
1.  **Consultation (1-2 Days)**: Review targets, client funnels, and setup parameters.
2.  **Visual Design (1 Week)**: Wireframe design mockups and typography layout approvals.
3.  **Architecture Build (2 Weeks)**: Coding, building custom transitions, and performance checks.
4.  **Launch & Verify**: Deployment checks, index setups, and handover audits.

### 💰 3. Transparent Rupee Pricing Plans
Configured to attract customers with high-value offers in the [Pricing](file:///d:/newbusiness/Landingpage/src/components/Pricing.jsx) block:
*   **Starter Package (₹5,000)**: Reduced from `₹12,000` (58% off) — ideal for early-stage digital pages (includes 5 custom pages, responsive build, and contact form).
*   **Growth Suite (₹10,000)**: Reduced from `₹25,000` (60% off) — advanced setup (12 responsive pages, CMS integrations, custom interactions, and 2 bespoke poster designs).
*   **Enterprise (From ₹15,000)**: Reduced from `₹30,000` (50% off) — starting tier for full-scale applications (unlimited layout pages, custom database layers, custom APIs, and priority support pathway).

### 🗣️ 4. Verified Client Reviews
Houses the interactive slide deck of customer feedback in the [Testimonials](file:///d:/newbusiness/Landingpage/src/components/Testimonials.jsx) block, focusing strictly on personal professional roles (e.g. Founder, COO, CEO, Marketing Director) for a clean, human-centered presentation.

---

## 🎨 Design System & Aesthetic Specs

The interface runs on a light brutalist editorial logic characterized by structural asymmetry, oversized condensed typography, flat cards, and heavy borders.

*   **Colors**:
    *   **Canvas Page Base**: Warm Off-White (`#e5e5e5`)
    *   **Card Backgrounds**: Solid Paper White (`#ffffff`)
    *   **Primary Containers / Accents**: Carbon Black (`#000000`)
    *   **Accent (Sparse)**: Mint Green (`#d1ffca`) used as background tabs, tags, and link states.
    *   **High-Contrast Highlights**: Voltage Yellow (`#fff100`) for focal elements.
*   **Typography**: Compact, line-height squeezed display sans-serifs coupled with structured body copy.
*   **Borders**: Thick, flat structural lines (no gradients or elevated box shadows).

---

## ⚡ Tech Stack

*   **Core Logic**: [React 18](https://react.dev/) + [Vite](https://vite.dev/)
*   **Aesthetic Styling**: Vanilla CSS + [Tailwind CSS](https://tailwindcss.com/)
*   **Motion Engineering**: [Framer Motion](https://www.framer.com/motion/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **API Integrations**: [Web3Forms](https://web3forms.com/) for contact processing

---

## 📂 Codebase Architecture & Components

The codebase is split into isolated React modules:
*   [Hero.jsx](file:///d:/newbusiness/Landingpage/src/components/Hero.jsx): Entrance portal displaying typography columns alongside a high-fidelity static brutalist product still-life render.
*   [Navbar.jsx](file:///d:/newbusiness/Landingpage/src/components/Navbar.jsx): Sticky editorial navigation pill component.
*   [Services.jsx](file:///d:/newbusiness/Landingpage/src/components/Services.jsx): Two-track capabilities columns covering *Website Architecture (Track 01)* and *Creative Poster Design (Track 02)*.
*   [Process.jsx](file:///d:/newbusiness/Landingpage/src/components/Process.jsx): Linear workflow pipeline detailing steps (Consultation ➜ Design ➜ Architecture ➜ Launch).
*   [Pricing.jsx](file:///d:/newbusiness/Landingpage/src/components/Pricing.jsx): Transparent pricing cards offering Starter, Growth, and Enterprise tiers with custom prefix badge attributes and strikes.
*   [Testimonials.jsx](file:///d:/newbusiness/Landingpage/src/components/Testimonials.jsx): Auto-playing feedback loop slider representing clients (with individual roles, no corporate branding).
*   [Contact.jsx](file:///d:/newbusiness/Landingpage/src/components/Contact.jsx): Fully functional client funnel form hooked directly into the **Web3Forms API**.
*   [Footer.jsx](file:///d:/newbusiness/Landingpage/src/components/Footer.jsx): Bottom-bar footer displaying contact channels (`cygnusstudio@gmail.com`) and remote collective details.

---

## 🔧 Form API Integration

The contact form is hooked into **Web3Forms**. Submitting a form sends client specifications directly to the Cygnus team:

*   **Endpoint**: `https://api.web3forms.com/submit`
*   **Access Token**: `ce67bfeb-747f-43ed-88cb-21671be162c1`
*   **Features**: Includes client-side validations, submit button disabled states, loading indicator, and custom AJAX exception reporting.

---

## 🚀 Local Setup & Run Commands

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/cygnus-studio/Portfolio.git
    cd Portfolio
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Start local development server**:
    ```bash
    npm run dev
    ```
    The application will launch on your local host: `http://localhost:5173/`

4.  **Production build compilation**:
    ```bash
    npm run build
    ```