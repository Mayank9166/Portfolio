# Advanced Customization Guide

## 🎨 Styling & Theming

### Custom Color Palette

Edit `tailwind.config.js`:
```js
extend: {
  colors: {
    primary: {
      50: '#f0f9ff',
      500: '#0ea5e9',
      900: '#082f49',
    },
    accent: {
      50: '#faf5ff',
      500: '#d946ef',
      900: '#3f0847',
    },
  },
}
```

### Gradient Accents

Modify gradient classes in components. For example, in `Hero.jsx`:
```jsx
className="from-blue-600 via-purple-600 to-pink-600" // Change these colors
```

### Font Customization

Update in `tailwind.config.js`:
```js
fontFamily: {
  sans: ['Your Font', 'sans-serif'],
  mono: ['Your Mono Font', 'monospace'],
}
```

## 🎬 Animation Customization

### Creating Custom Variants

Add to `src/animations/motionVariants.js`:
```js
export const customAnimation = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6, ease: "easeOut" }
};
```

### Adjusting Animation Speed

Change global animation speeds:
- **Typewriter**: Edit `speed` prop in `Hero.jsx`
- **Marquee**: Edit `speed` prop
- **Stagger**: Edit `staggerChildren` in `staggerContainer`

### Hover Effects

Customize hover behavior:
```jsx
whileHover={{ scale: 1.1, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}
```

## 🔧 Component Architecture

### Creating a New Component

1. Create file in `src/components/NewComponent.jsx`
2. Import animation variants:
```jsx
import { staggerItem, fadeIn } from '../animations/motionVariants';
import { motion } from 'framer-motion';
```
3. Structure with Framer Motion:
```jsx
<motion.div variants={staggerItem} initial="initial" animate="animate">
  {/* Content */}
</motion.div>
```

### Using Variants

```jsx
<motion.div
  initial="initial"
  animate="animate"
  variants={yourVariant}
  transition={{ duration: 0.6 }}
>
  Content
</motion.div>
```

## 📊 Data Management

### Adding More Projects

In `src/data/projects.js`:
```js
{
  id: 7,
  title: "Your Project",
  description: "Your description",
  image: "https://image-url.jpg",
  technologies: ["React", "Node", "MongoDB"],
  liveLink: "https://your-demo.com",
  githubLink: "https://github.com/you/repo",
  featured: true
}
```

### Adding More Profiles

In `src/data/profiles.js`:
```js
{
  id: 5,
  name: "New Platform",
  username: "your_username",
  profileLink: "https://platform-url.com/your_profile",
  icon: "🎯",
  stats: "Your Stats",
  rating: "Your Rating",
  color: "from-color-400 to-color-500"
}
```

## ✨ Performance Optimization

### Image Optimization
```jsx
<img
  src="image.jpg"
  alt="Description"
  loading="lazy"
  width="500"
  height="400"
/>
```

### Code Splitting

For large projects, implement lazy loading:
```jsx
import { lazy, Suspense } from 'react';

const Projects = lazy(() => import('./components/Projects'));

<Suspense fallback={<Loading />}>
  <Projects />
</Suspense>
```

### Reducing Bundle Size

1. Remove unused Tailwind classes
2. Optimize images (use WebP format)
3. Use production build: `npm run build`

## 🚀 Advanced Animations

### Scroll-Triggered Animations

Components already use `whileInView` for scroll triggers. Customize:
```jsx
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, amount: 0.8 }}
```

### Parallax Effect

Add to component:
```jsx
initial={{ y: 0 }}
whileInView={{ y: -50 }}
transition={{ duration: 0.8 }}
```

### Morphing Animations

```jsx
animate={{
  borderRadius: ['0%', '50%', '0%'],
}}
transition={{ duration: 3, repeat: Infinity }}
```

## 🔐 Security & SEO

### Meta Tags

Update in `index.html`:
```html
<meta name="description" content="Your portfolio description">
<meta name="keywords" content="React, Developer, Portfolio">
<meta property="og:title" content="Your Name - Developer">
<meta property="og:image" content="your-image-url">
```

### Robots & Sitemap

Add `robots.txt` to `public/`:
```
User-agent: *
Allow: /
Disallow: /admin
```

## 🌐 Internationalization (Optional)

### Multi-language Support

1. Install `react-i18next`:
```bash
npm install i18next react-i18next
```

2. Create `src/i18n/en.json`:
```json
{
  "hero.title": "Your Name",
  "hero.role": "Full Stack Developer"
}
```

3. Use in component:
```jsx
import { useTranslation } from 'react-i18next';
const { t } = useTranslation();
<h1>{t('hero.title')}</h1>
```

## 📱 Mobile-First Responsive Design

### Responsive Breakpoints

Tailwind breakpoints (already configured):
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

### Testing Responsive Design

1. Use browser DevTools
2. Test at: 320px, 768px, 1024px, 1440px

## 🎯 Analytics Integration (Optional)

### Google Analytics

1. Install:
```bash
npm install react-ga4
```

2. Add to `main.jsx`:
```jsx
import ReactGA from 'react-ga4';
ReactGA.initialize('G-XXXXXXXXXX');
```

## 🔗 Social Meta Integration

### Open Graph & Twitter Cards

Already included in `index.html`. Update these values:
- `og:title`, `og:description`, `og:image`
- `twitter:card`, `twitter:creator`

## ⚡ Performance Metrics

### Core Web Vitals

- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1

Monitor with:
- [PageSpeed Insights](https://pagespeed.web.dev)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)

---

**Ready to level up your portfolio? Get started with these customizations!**
