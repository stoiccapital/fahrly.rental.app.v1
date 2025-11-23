# Stripe Homepage Clone

A 1-page website skeleton that recreates Stripe's homepage structure with 12 distinct sections.

## File Structure

```
/
├── index.html              # Main HTML file with SSI includes
├── html/
│   └── partials/          # HTML partials for each section
│       ├── _head.html
│       ├── _nav.html
│       ├── _hero.html
│       ├── _trust.html
│       ├── _problem.html
│       ├── _overview-cards.html
│       ├── _deepdive-1.html
│       ├── _deepdive-2.html
│       ├── _how-it-works.html
│       ├── _metrics.html
│       ├── _case-study.html
│       ├── _pricing.html
│       ├── _final-cta.html
│       └── _footer.html
├── css/
│   ├── reset.css          # CSS reset
│   ├── tokens.css         # Design tokens (colors, typography, spacing)
│   ├── base.css           # Base styles and typography
│   ├── components.css     # Reusable components (buttons, cards, etc.)
│   ├── sections.css       # Section-specific styles
│   └── utilities.css      # Utility classes
└── js/
    └── main.js            # Main JavaScript (scroll reveal, mobile nav)
```

## Setup

This project uses Server-Side Includes (SSI) for HTML partials. A simple Node.js server is included that processes SSI includes automatically.

### Quick Start (Recommended)

```bash
# Start the local server (uses Node.js built-in modules, no install needed)
node server.js
```

Then open your browser to: **http://localhost:3000**

### Alternative Options

**Python SimpleHTTPServer (won't process SSI):**
```bash
# Python 3
python3 -m http.server 8000

# Note: This won't process SSI includes, so you'll see the include comments
```

**Manual build:**
If you prefer not to use SSI, you can manually combine the partials into `index.html` by replacing the `<!--#include file="..." -->` comments with the actual file contents.

## Features

- **12-section structure** matching Stripe's homepage flow
- **Responsive design** with mobile-first approach
- **Stripe-like typography** scale and spacing rhythm
- **Subtle animations** with scroll reveal effects
- **Modular CSS** architecture for easy maintenance
- **Pure HTML/CSS/JS** - no frameworks or build tools required

## Design System

- **Colors**: Neutral base with primary accent (#635bff)
- **Typography**: 2 font weights (400, 600), responsive scale
- **Spacing**: 32/48/64px vertical rhythm
- **Container**: Max-width 1200px, centered

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge) with ES6+ support.

