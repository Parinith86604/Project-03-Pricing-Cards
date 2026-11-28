# InternCircle Project 03 — Responsive Product Pricing Cards

A modern, accessible, and responsive SaaS pricing card component featuring interactive Monthly/Yearly billing toggles, prominent Popular plan highlighting, smooth hover micro-interactions, and mobile-first column re-ordering.

Built strictly according to the **InternCircle Project 03** specifications with the signature project color palette.

---

## 🚀 Live Demo & Links

- **GitHub Repository**: [https://github.com/Parinith86604/Project-03-Pricing-Cards](https://github.com/Parinith86604/Project-03-Pricing-Cards)
- **Live Deployment**: [https://parinith86604.github.io/Project-03-Pricing-Cards/](https://parinith86604.github.io/Project-03-Pricing-Cards/)

---

## 🎨 Color Palette

| Name | Hex Code | Purpose |
| :--- | :--- | :--- |
| **Jet Black** | `#090B10` | App background canvas & radial glow backdrop |
| **Charcoal** | `#111720` | Card surface container |
| **Cerulean Blue** | `#007BA7` | Active toggle switcher, brand primary |
| **Bright Blue** | `#38B8E2` | Currency symbols, feature checkmarks, badges & borders |
| **Neon Rose** | `#FF2E74` | Popular plan border, ribbon badge, primary CTA button |

---

## ✨ Features & Requirements Implemented

1. **Three Clear Plans**:
   - **Starter**: Essential tools for individual creators and solo builders ($19/mo or $180/yr).
   - **Pro (Most Popular)**: Elevated package with Neon Rose gradient ribbon badge, glowing border, and primary CTA ($49/mo or $470/yr, ~20% discount).
   - **Team**: Full collaboration suite with enterprise security and governance ($99/mo or $950/yr, ~20% discount).
2. **Interactive Billing Cycle Toggle**:
   - Real semantic `<button>` elements with dynamic `aria-pressed` attributes.
   - Smooth numerical price transition and unit swapping between `"per month"` and `"per year"`.
   - Data stored in clean HTML attributes (`data-monthly` and `data-yearly`) without hardcoding numbers in JavaScript.
3. **Highlighted Popular Plan**:
   - Elevated card styling with distinctive Neon Rose border (`#FF2E74`), subtle scaling, and glowing shadow.
   - Floating gradient ribbon badge (`Popular`) positioned at top right.
4. **Smooth Hover & Micro-Interactions**:
   - Smooth `translateY(-6px)` card elevation and deeper dynamic drop shadows (`0 20px 45px rgba(0, 0, 0, 0.65)`).
   - Wrapped in `@media (prefers-reduced-motion: reduce)` to respect user accessibility preferences.
5. **Mobile-First Responsive Layout**:
   - **Desktop (≥ 800px)**: 3-column balanced CSS Grid.
   - **Tablet / Mobile (< 800px down to 360px)**: Clean single-column vertical stack with **Popular plan automatically placed first** (`order: -1`).
6. **Accessibility & Contrast**:
   - Strict WCAG 2.1 AA text contrast compliance across all text and buttons.
   - Keyboard navigable with high-visibility `:focus-visible` outline rings.

---

## 📁 File Structure

```
Project-03-Pricing-Cards/
├── index.html       # Semantic HTML5 markup with pricing data attributes
├── styles.css       # Signature dark UI styling, CSS Grid, hover & media queries
├── script.js        # Accessible toggle controller for billing periods
└── README.md        # Comprehensive documentation and test verification report
```

---

## 🛠️ Technologies Used

- **HTML5**: Semantic tags (`<main>`, `<section>`, `<article>`, `<button>`, `<ul>`, `<li>`), ARIA attributes (`aria-pressed`, `aria-labelledby`, `aria-hidden`).
- **CSS3**: CSS Grid, Flexbox, CSS Custom Properties (variables), Transitions, Transforms, `@media (prefers-reduced-motion: reduce)`.
- **Vanilla JavaScript (ES6)**: Clean DOM manipulation, event listeners, dynamic attribute switching.

---

## 🧪 Testing & Verification Results

All criteria from the InternCircle Project 03 Guide were verified via headless and real browser testing:

| Check | Requirement | Result |
| :--- | :--- | :--- |
| **Plan Content** | 3 clear plans with 5 distinct features each | **PASSED** |
| **Popular Highlight** | Pro plan highlighted with ribbon badge and Neon Rose border | **PASSED** |
| **Billing Toggle** | Switches prices ($19/$49/$99 ↔ $180/$470/$950) & labels ("per month" ↔ "per year") | **PASSED** |
| **Data Attributes** | Prices sourced purely from `data-monthly` / `data-yearly` | **PASSED** |
| **Reduced Motion** | `@media (prefers-reduced-motion: reduce)` disables transform | **PASSED** |
| **1280px Layout** | 3-column side-by-side grid | **PASSED** |
| **768px Layout** | Stacked 1-column with Popular plan ordered first | **PASSED** |
| **360px Layout** | Stacked 1-column with zero overflow, touch-friendly CTA buttons | **PASSED** |
| **Accessibility** | Semantic buttons, `aria-pressed`, focus-visible, ≥ 4.5:1 contrast | **PASSED** |
| **Console Errors** | 0 errors or warnings during all interactions | **PASSED** |

---

## 💻 Local Setup & Execution

1. Clone or download this repository:
   ```bash
   git clone https://github.com/Parinith86604/Project-03-Pricing-Cards.git
   cd Project-03-Pricing-Cards
   ```
2. Open `index.html` directly in any modern browser, or run a local server:
   ```bash
   # Using Python 3:
   python -m http.server 3000
   ```
3. Open `http://localhost:3000` in your web browser.
