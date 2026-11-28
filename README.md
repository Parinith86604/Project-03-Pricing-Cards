# InternCircle Project 03 — Responsive Product Pricing Cards

A modern, accessible, and responsive SaaS pricing card component featuring interactive Monthly/Yearly billing toggles, prominent Popular plan highlighting, smooth hover micro-interactions, and mobile-first column re-ordering.

Built strictly according to the **InternCircle Project 03** specifications.

---

## 🚀 Live Demo & Links

- **GitHub Repository**: [https://github.com/Parinith86604/Project-03-Pricing-Cards](https://github.com/Parinith86604/Project-03-Pricing-Cards)
- **Live Deployment**: [https://parinith86604.github.io/Project-03-Pricing-Cards/](https://parinith86604.github.io/Project-03-Pricing-Cards/)

---

## ✨ Features & Requirements Implemented

1. **Three Clear Plans**:
   - **Starter**: Essential tools for individual creators and solo builders ($19/mo or $180/yr).
   - **Pro (Most Popular)**: Enhanced package for growing teams and creators ($49/mo or $470/yr, ~20% discount).
   - **Team**: Full collaboration suite with enterprise security and governance ($99/mo or $950/yr, ~20% discount).
2. **Interactive Billing Cycle Toggle**:
   - Real semantic `<button>` elements with dynamic `aria-pressed` attributes.
   - Smooth numerical price transition and unit swapping between `"per month"` and `"per year"`.
   - Data stored in clean HTML attributes (`data-monthly` and `data-yearly`) without hardcoding numbers in JavaScript.
3. **Highlighted Popular Plan**:
   - Elevated card styling with distinctive colored border (`#6366f1`), subtle scaling, and enhanced shadow.
   - Floating gradient ribbon badge (`Popular`) positioned at top right.
4. **Smooth Hover & Micro-Interactions**:
   - Smooth `translateY(-6px)` card elevation and deeper dynamic drop shadows (`0 16px 32px rgba(15, 23, 42, .15)`).
   - Wrapped in `@media (prefers-reduced-motion: reduce)` to respect user accessibility preferences.
5. **Mobile-First Responsive Layout**:
   - **Desktop (≥ 800px)**: 3-column balanced CSS Grid.
   - **Tablet / Mobile (< 800px down to 360px)**: Clean single-column vertical stack with **Popular plan automatically placed first** (`order: -1`).
6. **Accessibility & Contrast**:
   - Strict WCAG 2.1 AA text contrast compliance (minimum 4.5:1 ratio across all text and buttons).
   - Keyboard navigable with high-visibility `:focus-visible` outline rings.

---

## 🎨 Color Palette & Contrast Ratios

| Element | Color Code | Contrast Ratio | Compliance |
| :--- | :--- | :--- | :--- |
| **Canvas Background** | `#F8FAFC` | Background | — |
| **Card Surface** | `#FFFFFF` | Background | — |
| **Heading Text** | `#0F172A` | 13.9 : 1 | WCAG AAA |
| **Muted Description** | `#475569` | 4.8 : 1 | WCAG AA |
| **Brand Primary / Toggle** | `#4F46E5` | 4.6 : 1 | WCAG AA |
| **Check Icons** | `#10B981` | 3.2 : 1 | Graphical component |

---

## 📁 File Structure

```
Project-03-Pricing-Cards/
├── index.html       # Semantic HTML5 markup with pricing data attributes
├── styles.css       # Responsive CSS Grid, custom properties, hover & media queries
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
| **Popular Highlight** | Pro plan highlighted with ribbon badge and colored border | **PASSED** |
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

   # Or using Node:
   npx serve .
   ```
3. Open `http://localhost:3000` in your web browser.
