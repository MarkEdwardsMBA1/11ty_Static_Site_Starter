# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an Eleventy (11ty) static site generator starter template using:
- **Eleventy** as the static site generator
- **Nunjucks** as the templating engine  
- **Tailwind CSS** with basic configuration for content detection
- **PostCSS** with Autoprefixer for CSS processing

The project includes a minimal `tailwind.config.js` that specifies content sources for proper CSS purging. All core Tailwind utility classes are available and the configuration can be extended as needed.

## Development Commands

```bash
# Install dependencies
npm install

# Start development server with hot reload
npm run dev
# Opens site at http://localhost:8082/

# Build for production
npm run build
```

## Project Structure

When fully set up, the project follows this structure:

```
├── .eleventy.js               # Eleventy configuration
├── postcss.config.js          # PostCSS config (Tailwind + Autoprefixer)
├── tailwind.config.js         # Tailwind CSS configuration
├── package.json               # Scripts & dependencies
├── CLAUDE.md                  # Development documentation
├── .gitignore                 # Git ignore rules
├── src/                       # Input directory
│   ├── styles/
│   │   └── main.css           # Tailwind CSS entry point
│   ├── _includes/
│   │   ├── layouts/base.njk   # Base layout template
│   │   └── partials/header.njk # Header component
│   ├── index.njk              # Homepage
│   └── about.njk              # About page
└── _site/                     # Generated output directory
```

## Key Architecture Points

- **Input Directory**: `src/` - All source files go here
- **Output Directory**: `_site/` - Generated static files (ignored in git)
- **Templates**: Use `.njk` extension for Nunjucks templates
- **Layouts**: Stored in `src/_includes/layouts/`
- **Partials**: Stored in `src/_includes/partials/`
- **Styles**: CSS files in `src/styles/` processed through PostCSS

## Tailwind Usage

- Uses Tailwind CSS with a basic configuration file (`tailwind.config.js`)
- Content sources are configured to scan `./src/**/*.{njk,html,js}` for class usage
- This enables proper CSS purging and ensures only used classes are included in production
- The configuration can be extended to add:
  - Custom colors, fonts, spacing
  - Tailwind plugins
  - Custom utility classes
  - Responsive breakpoints

Example customization:
```js
module.exports = {
  content: ["./src/**/*.{njk,html,js}"],
  theme: {
    extend: {
      colors: {
        'brand': '#your-color',
      }
    },
  },
  plugins: [],
}
```

## Development Notes

- The project uses pure static files with no JavaScript bundler
- PostCSS handles CSS processing automatically during development
- Eleventy watches for file changes and rebuilds automatically in dev mode
- Browser compatibility handled via Autoprefixer