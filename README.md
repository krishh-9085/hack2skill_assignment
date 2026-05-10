# 🚀 High-Performance Hackathon Landing Page

A premium, interactive, and highly optimized landing page built for a modern hackathon experience. This project focuses on **visual excellence**, **performance optimization**, and **semantic accessibility**.

---

## ✨ Key Features

### 🎨 Visual & UX Excellence
- **Premium Aesthetics**: Sleek dark-mode design with vibrant purple accents, glassmorphism, and modern typography.
- **Interactive Animations**: Smooth, scroll-triggered animations powered by **Framer Motion**.
- **Smooth Scrolling**: Integrated with **Lenis** for a buttery-smooth desktop experience.
- **Custom UI Components**: Hand-crafted interactive elements, including a draggable horizontal timeline and magnetic-style buttons.

### ⚡ Performance Optimizations
- **Code Splitting & Lazy Loading**: Secondary sections (About, Challenges, FAQ, etc.) are dynamically imported using `React.lazy` and `Suspense` to minimize the initial bundle size.
- **Component Memoization**: Heavy list components (e.g., `ChallengeItem`, `FAQItem`) are wrapped in `React.memo` to prevent unnecessary re-renders.
- **Static Data Stability**: All static content (FAQs, Challenges, Timelines) is extracted outside the component render cycle to ensure memory efficiency.
- **Asset Optimization**: High-impact images utilize `loading="lazy"` to defer off-screen loading and improve LCP.
- **Optimized Event Handlers**: Used `useCallback` for complex interaction logic to stabilize function identities across renders.

### ♿ Accessibility & SEO
- **Semantic HTML5**: Fully refactored to use landmarks (`<main>`, `<section>`, `<h2>`, `<ol>`, `<li>`) for better screen reader compatibility.
- **SEO Best Practices**: Proper heading hierarchy and semantic tagging for improved search engine indexing.

---

## 🛠️ Tech Stack

- **Core**: [React 19](https://react.dev/)
- **Bundler**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Scrolling**: [Lenis](https://lenis.darkroom.engineering/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation
1. **Clone the repository:**
   ```bash
   git clone https://github.com/krishh-9085/hack2skill_assignment.git
   cd hack2skill_assignment
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

### Running the Project
- **Development Server:**
  ```bash
  npm run dev
  ```
  Open [http://localhost:5173](http://localhost:5173) in your browser.

- **Production Build:**
  ```bash
  npm run build
  ```

---

## 📂 Project Structure

```text
src/
├── components/
│   ├── layout/       # Global Navbar, Footer, Background
│   ├── sections/     # Modular Landing Page Sections (Lazy Loaded)
│   ├── providers/    # SmoothScroll (Lenis) provider
│   └── ui/           # Reusable UI primitives (Reveal, etc.)
├── assets/           # Images and static assets
├── App.jsx           # Main App component with Suspense routing
└── main.jsx          # Entry point
```

---

## 📄 License
Distributed under the MIT License.
