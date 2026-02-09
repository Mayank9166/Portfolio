# Project File Structure

## Complete Directory Tree

```
Portfolio/
├── public/                          # Static files
│   └── (favicon, manifest, etc.)
├── src/
│   ├── components/
│   │   ├── Hero.jsx                # Hero section with typewriter
│   │   ├── AnimatedText.jsx        # Reusable typewriter component
│   │   ├── Marquee.jsx             # Infinite scrolling marquee
│   │   ├── CodingProfiles.jsx      # Coding platform cards
│   │   ├── GithubStats.jsx         # GitHub statistics display
│   │   ├── Projects.jsx            # Project showcase grid
│   │   └── SectionWrapper.jsx      # Animated section container
│   ├── animations/
│   │   └── motionVariants.js       # Reusable Framer Motion variants
│   ├── data/
│   │   ├── profiles.js             # Coding profiles data
│   │   └── projects.js             # Projects data
│   ├── pages/
│   │   └── Home.jsx                # Main home page
│   ├── App.jsx                     # Root app component
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Global styles & animations
├── .eslintrc.json                  # ESLint configuration
├── .env.example                    # Environment variables template
├── .gitignore                      # Git ignore rules
├── index.html                      # HTML entry point
├── package.json                    # Dependencies & scripts
├── postcss.config.js               # PostCSS configuration
├── tailwind.config.js              # Tailwind CSS configuration
├── vite.config.js                  # Vite configuration
├── README.md                       # Main documentation
├── QUICKSTART.md                   # Quick start guide
├── ADVANCED_CUSTOMIZATION.md       # Advanced guide
├── COMPONENT_API.md                # Component reference
└── PROJECT_STRUCTURE.md            # This file
```

## What Each File Does

### Root Configuration Files

#### `package.json`
- Manages project dependencies
- Defines npm scripts (dev, build, preview)
- React, Framer Motion, Tailwind CSS versions

#### `vite.config.js`
- Configures Vite bundler
- Sets development server to port 3000
- Auto-opens browser on npm run dev

#### `tailwind.config.js`
- Tailwind CSS configuration
- Custom colors and animations
- Dark mode settings

#### `postcss.config.js`
- PostCSS plugin configuration
- Enables Tailwind and Autoprefixer

#### `.eslintrc.json`
- Code linting rules
- ESLint configuration
- React and hooks plugin settings

#### `index.html`
- HTML entry point
- Meta tags and SEO
- Google Fonts integration
- Links root div for React

#### `.gitignore`
- Specifies files to skip in git
- Node modules, dist, env files

#### `.env.example`
- Template for environment variables
- Copy to `.env.local` and fill in your info

### Source Code (`src/`)

#### `main.jsx`
```
React entry point that mounts App to the DOM
```

#### `App.jsx`
```
Root component that renders the Home page
```

#### `index.css`
```
Global styles, animations, and Tailwind imports
Contains custom CSS animations and utilities
```

### Components (`src/components/`)

#### `Hero.jsx`
- Landing page section
- Typewriter animation with role cycling
- Animated background elements
- CTA buttons and social links
- Size: ~150 lines

#### `AnimatedText.jsx`
- Reusable typewriter component
- Props: texts, speed, delay, className
- Blinking cursor animation
- Size: ~80 lines

#### `SectionWrapper.jsx`
- Container for sections
- Built-in stagger animations
- Props: children, className, id, noStagger
- Size: ~25 lines

#### `Marquee.jsx`
- Infinite horizontal scrolling
- Gradient edge effects
- Pause on hover
- Props: items, speed, className
- Size: ~75 lines

#### `CodingProfiles.jsx`
- Grid of profile cards
- Hover glow effects
- Links to actual profiles
- Props: profiles array
- Size: ~60 lines

#### `GithubStats.jsx`
- GitHub stats image display
- Lazy loading support
- Responsive grid
- Size: ~50 lines

#### `Projects.jsx`
- Project showcase grid
- Hover overlay with buttons
- Tech stack badges
- Props: projects array
- Size: ~100 lines

### Animations (`src/animations/`)

#### `motionVariants.js`
```js
~300+ lines of reusable Framer Motion animation variants
Includes: fadeIn, slideUp, slideLeft, staggerContainer, etc.
Centralized animation library for consistency
```

### Data (`src/data/`)

#### `profiles.js`
```js
Array of coding platform profiles
Each profile has: id, name, username, link, icon, stats, rating, color
Update with your actual usernames and links
```

#### `projects.js`
```js
Array of portfolio projects
Each project has: id, title, description, image, technologies, links, featured
Add your best 3-6 projects
```

### Pages (`src/pages/`)

#### `Home.jsx`
```
Combines all components into the main page
Defines the overall structure and flow
Includes CTA section and footer
Imports data from profiles.js and projects.js
```

## Data Flow

### Component Hierarchy
```
App
 └── Home
      ├── Hero
      ├── Marquee (with SectionWrapper)
      ├── CodingProfiles (with SectionWrapper)
      │    └── Profiles from profiles.js
      ├── GithubStats (with SectionWrapper)
      ├── Projects (with SectionWrapper)
      │    └── Projects from projects.js
      └── Footer
```

### Animation Flow
```
motionVariants.js (imports)
         ↓
Components use variants
         ↓
Framer Motion renders animations
         ↓
User sees smooth transitions
```

### Data Flow
```
profiles.js & projects.js → Home.jsx → Components → Display
```

## File Sizes Reference

| Component | Size | Complexity |
|-----------|------|------------|
| Hero.jsx | ~150 lines | High |
| Projects.jsx | ~100 lines | Medium |
| motionVariants.js | ~300 lines | High |
| Home.jsx | ~200 lines | High |
| Marquee.jsx | ~75 lines | Medium |
| SectionWrapper.jsx | ~25 lines | Low |
| AnimatedText.jsx | ~80 lines | Medium |
| CodingProfiles.jsx | ~60 lines | Medium |
| GithubStats.jsx | ~50 lines | Low |

## Important Customization Points

### Must Edit
1. **src/components/Hero.jsx** - Your name and roles
2. **src/data/profiles.js** - Your usernames
3. **src/data/projects.js** - Your projects

### Should Edit
4. **src/pages/Home.jsx** - Email and social links
5. **index.html** - Meta tags and title
6. **src/components/GithubStats.jsx** - GitHub username

### Can Edit (Optional)
7. **tailwind.config.js** - Colors and theme
8. **src/index.css** - Global styles
9. **src/animations/motionVariants.js** - Animation speeds

## Import Structure

### Component Imports
```jsx
// From components
import Hero from './components/Hero';
import SectionWrapper from './components/SectionWrapper';

// From data
import { projects } from './data/projects';
import { codingProfiles } from './data/profiles';

// From animations
import { fadeIn, slideUp } from './animations/motionVariants';

// From Framer Motion
import { motion } from 'framer-motion';
```

## Build Output

When you run `npm run build`:
```
dist/
├── index.html          # Minified HTML
├── assets/
│   ├── index-xxxx.js   # Minified JavaScript
│   ├── index-xxxx.css  # Minified CSS
│   └── (other assets)
```

Ready to deploy the `dist/` folder to hosting!

## Quick Navigation

- [README.md](README.md) - Full documentation
- [QUICKSTART.md](QUICKSTART.md) - Quick start guide
- [ADVANCED_CUSTOMIZATION.md](ADVANCED_CUSTOMIZATION.md) - Advanced tips
- [COMPONENT_API.md](COMPONENT_API.md) - Component reference
