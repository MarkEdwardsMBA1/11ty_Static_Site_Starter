# 11ty Static Site Starter

A minimal, production-ready starter template using Eleventy + Nunjucks + PostCSS + Tailwind CSS.

## ✨ Features

- ⚡ **[Eleventy](https://www.11ty.dev/)** - Fast, flexible static site generator
- 🎨 **[Nunjucks](https://mozilla.github.io/nunjucks/)** - Powerful templating engine with inheritance
- 🎯 **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework with sensible defaults
- 🔧 **[PostCSS](https://postcss.org/)** - CSS processing with [Autoprefixer](https://github.com/postcss/autoprefixer)
- 🔥 **Hot reload** - Development server with automatic rebuilds
- 📱 **Responsive design** - Mobile-first approach with Tailwind utilities
- 🚀 **Zero configuration** - Works out of the box, customize when needed

Perfect for:
- 🎯 Demos and prototypes
- 📚 Learning Tailwind CSS
- 🌱 Minimalist static sites
- ⚡ Fast project kickstarts

---

## 🚀 Quick Start

### Prerequisites
- **Node.js 18+** (check with `node --version`)
- **npm** or **yarn**

### Setup
```bash
git clone https://github.com/MarkEdwardsMBA1/11ty_Static_Site_Starter.git
cd 11ty_Static_Site_Starter
npm install
npm run dev
```

✅ Open [http://localhost:8082](http://localhost:8082) to see your site!

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production (outputs to `_site/`) |
| `npm run start` | Start production server |

## 📁 Project Structure

```
.
├── .eleventy.js               # Eleventy configuration
├── postcss.config.js          # PostCSS config (Tailwind + Autoprefixer)
├── tailwind.config.js         # Tailwind CSS configuration
├── package.json               # Dependencies & scripts
├── CLAUDE.md                  # Development documentation
├── .gitignore                 # Git ignore rules
├── src/                       # Source files
│   ├── styles/
│   │   └── main.css           # Tailwind CSS entry point
│   ├── _includes/
│   │   ├── layouts/
│   │   │   └── base.njk       # Base HTML layout
│   │   └── partials/
│   │       └── header.njk     # Header component
│   ├── index.njk              # Homepage
│   └── about.njk              # About page
└── _site/                     # Generated site (auto-created)
    ├── index.html
    ├── about/
    └── styles/main.css        # Compiled CSS
```

## 🎨 Customizing Tailwind

The starter includes a basic `tailwind.config.js` that you can extend:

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

## 🚀 Deployment

Build the project for production:

```bash
npm run build
```

This creates a `_site/` directory with static files ready for deployment.

### Popular Deployment Options

| Platform | Build Command | Output Directory |
|----------|--------------|------------------|
| **[Netlify](https://netlify.com)** | `npm run build` | `_site` |
| **[Vercel](https://vercel.com)** | `npm run build` | `_site` |
| **[GitHub Pages](https://pages.github.com)** | `npm run build` | `_site` |
| **[Surge.sh](https://surge.sh)** | `npm run build` | `_site` |

## 🤝 Contributing

Contributions are welcome! This is meant to be a community resource.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Eleventy](https://11ty.dev) - The amazing static site generator
- [Tailwind CSS](https://tailwindcss.com) - The utility-first CSS framework
- [Nunjucks](https://mozilla.github.io/nunjucks/) - The flexible templating engine
