# FlowPilot Landing Page

A modern, fully static SaaS landing page built with vanilla HTML, CSS, and JavaScript. Features responsive design, smooth animations, and comprehensive SEO optimization.

## Live Demo

🔗[ [View Live Demo](https://your-demo-link.com)](https://johnjoshuajj200m.github.io/flowpilot-saas-landing/)

## Screenshots

<!-- Add screenshots here -->
![Desktop View](./screenshots/desktop.png)
![Mobile View](./screenshots/mobile.png)

## Features

- **Fully Responsive** - Mobile-first design that works across all devices
- **Performance Optimized** - Static HTML/CSS/JS with no external dependencies
- **Smooth Animations** - Scroll reveal effects using IntersectionObserver
- **Interactive Components** - Pricing toggle, mobile navigation, form validation
- **SEO Ready** - Meta tags, Open Graph, Twitter cards, and JSON-LD structured data
- **Accessible** - ARIA labels, keyboard navigation, focus states, reduced motion support
- **Modern UI** - Dark theme with glassmorphism effects and gradient accents
- **Dashboard Mock** - CSS-only product UI showcase in hero section

## Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, animations, glassmorphism
- **Vanilla JavaScript** - No frameworks or libraries
- **System Fonts** - No external font loading

## Getting Started

### Prerequisites

None. This is a static site with no build process or dependencies.

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/flowpilot-landing.git
cd flowpilot-landing
```

2. Open `index.html` in your browser, or serve locally:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve

# Using PHP
php -S localhost:8000
```

3. Navigate to `http://localhost:8000` in your browser.

## Project Structure

```
flowpilot-landing/
├── index.html          # Main HTML file with all sections
├── styles.css          # All styles (theme, components, responsive)
├── script.js           # JavaScript functionality (modular IIFEs)
└── README.md          # This file
```

### File Overview

- **index.html** - Semantic HTML structure with sections: hero, features, use cases, testimonials, pricing, FAQ, case study, and CTA
- **styles.css** - Organized CSS with variables, component styles, animations, and responsive breakpoints
- **script.js** - Modular JavaScript for mobile menu, pricing toggle, form validation, smooth scroll, and scroll reveal

## Accessibility

- Semantic HTML5 elements
- ARIA labels and roles where needed
- Keyboard navigation support
- Visible focus indicators (`:focus-visible`)
- Reduced motion support (`prefers-reduced-motion`)
- Skip to content link
- Proper heading hierarchy (H1 → H2 → H3)
- Form labels and error messages

## SEO

- Meta title and description
- Open Graph tags for social sharing
- Twitter Card metadata
- JSON-LD structured data (Organization, WebSite)
- Canonical URL
- Semantic HTML structure
- Proper heading hierarchy

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge) with support for:
- CSS Custom Properties
- IntersectionObserver API
- ES6 JavaScript

## License

This project is for personal portfolio use. All rights reserved.

---

Built with ❤️ using vanilla web technologies.

