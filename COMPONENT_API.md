# Component API Reference

## Core Components

### Hero Component
**File**: `src/components/Hero.jsx`

Main landing section with animated typewriter effect.

#### Features
- Animated name and role display
- Typewriter text cycling through multiple roles
- Animated background with blob shapes
- CTA buttons
- Social media links
- Scroll indicator

#### Props
None (customization via direct editing)

#### Customization
```jsx
// Edit roles array (line 8-13)
const roles = [
  "Your Role 1",
  "Your Role 2",
];

// Edit CTA button links (line 112-128)
// Edit social links (line 136-151)
```

#### Key Methods
- Uses `AnimatedText` component for typewriter effect
- `slideRight` and `slideLeft` animation variants
- Blob animation using CSS keyframes

---

### AnimatedText Component
**File**: `src/components/AnimatedText.jsx`

Reusable typewriter animation component.

#### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `texts` | Array | `['Full Stack Developer']` | Array of strings to cycle through |
| `speed` | Number | `100` | Speed of typing in ms |
| `delay` | Number | `1500` | Delay before deleting text in ms |
| `className` | String | `''` | CSS classes for styling |

#### Usage Example
```jsx
import AnimatedText from './components/AnimatedText';

<AnimatedText
  texts={["Developer", "Designer", "Creator"]}
  speed={80}
  delay={2000}
  className="text-4xl font-bold"
/>
```

#### Features
- Letter-by-letter typing animation
- Blinking cursor with opacity transition
- Automatic role cycling with smooth transitions
- Clean, reusable component

---

### Marquee Component
**File**: `src/components/Marquee.jsx`

Infinite horizontal scrolling component.

#### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | Array | `[]` | Array of items to scroll |
| `speed` | Number | `20` | Scroll speed in seconds |
| `className` | String | `''` | Container CSS classes |

#### Item Structure
```js
{
  name: "Technology Name",
  icon: "🎯" // Emoji or icon
}
```

#### Usage Example
```jsx
import Marquee from './components/Marquee';

const items = [
  { name: 'React', icon: '⚛️' },
  { name: 'Node.js', icon: '🟢' },
];

<Marquee items={items} speed={25} />
```

#### Features
- Seamless infinite loop with duplicated items
- Gradient fade effects at edges
- Pause animation on hover
- Fully responsive

---

### SectionWrapper Component
**File**: `src/components/SectionWrapper.jsx`

Animated section container with stagger effects.

#### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | Required | Section content |
| `className` | String | `''` | Additional CSS classes |
| `id` | String | `''` | Section ID for anchors |
| `noStagger` | Boolean | `false` | Disable stagger animation |

#### Usage Example
```jsx
import SectionWrapper from './components/SectionWrapper';

<SectionWrapper 
  id="projects" 
  className="bg-gradient-to-b from-blue-50 to-transparent"
  noStagger={false}
>
  <h2>My Projects</h2>
  {/* Content */}
</SectionWrapper>
```

#### Features
- Built-in stagger animation for children
- Viewport-triggered animations
- Responsive padding (py-16, md:py-24, lg:py-32)
- Optional stagger animation

---

### CodingProfiles Component
**File**: `src/components/CodingProfiles.jsx`

Displays coding platform profile cards.

#### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `profiles` | Array | `[]` | Profile objects array |

#### Profile Object Structure
```js
{
  id: 1,
  name: "LeetCode",
  username: "username",
  profileLink: "https://leetcode.com/...",
  icon: "⚙️",
  stats: "400+ Problems",
  rating: "⭐ Expert",
  color: "from-yellow-400 to-orange-500"
}
```

#### Usage Example
```jsx
import CodingProfiles from './components/CodingProfiles';
import { codingProfiles } from './data/profiles';

<CodingProfiles profiles={codingProfiles} />
```

#### Features
- Hover scale and glow effects
- Gradient colored borders
- Links to actual profiles
- 4-column responsive grid
- Staggered entrance animation

#### Data File
See `src/data/profiles.js` for profile data structure and editing.

---

### GithubStats Component
**File**: `src/components/GithubStats.jsx`

Displays GitHub statistics images.

#### Features
- Lazy loading for performance
- Three stat types:
  - GitHub Statistics
  - GitHub Streak
  - Top Languages
- Responsive grid layout
- Fade-in animation on scroll
- Loading skeleton animation

#### Customization
```jsx
// Edit in component (around line 8-26)
const stats = [
  {
    id: 1,
    title: "Custom Title",
    src: "https://github-readme-stats.vercel.app/api?username=YOURNAME",
    alt: "Description"
  },
  // More stats...
];
```

---

### Projects Component
**File**: `src/components/Projects.jsx`

Grid of project showcase cards.

#### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `projects` | Array | `[]` | Project objects array |

#### Project Object Structure
```js
{
  id: 1,
  title: "Project Title",
  description: "Short description",
  image: "https://image-url.jpg",
  technologies: ["React", "Node", "MongoDB"],
  liveLink: "https://demo.com",
  githubLink: "https://github.com/...",
  featured: true
}
```

#### Usage Example
```jsx
import Projects from './components/Projects';
import { projects } from './data/projects';

<Projects projects={projects} />
```

#### Features
- 3-column responsive grid
- Image zoom on hover
- Overlay with action buttons
- Technology badges
- Links to live demo and GitHub
- Staggered entrance animation

#### Data File
See `src/data/projects.js` for project data structure and editing.

---

## Animation Variants

### Available Variants

Located in `src/animations/motionVariants.js`

| Variant | Purpose | Use Case |
|---------|---------|----------|
| `fadeIn` | Simple opacity transition | General fade-in effects |
| `slideUp` | Slide up with fade | Text/element entrance from bottom |
| `slideLeft` | Slide from right | Hero text entrance |
| `slideRight` | Slide from left | Content entrance |
| `scaleOnHover` | Scale on hover | Button/card interactions |
| `staggerContainer` | Container for staggered children | Lists, grids |
| `staggerItem` | Individual item in stagger | List/grid items |
| `textReveal` | Letter-by-letter reveal | Text animations |
| `bounceIn` | Spring-based bounce | Attention-grabbing entrance |
| `rotateIn` | Rotate during entrance | Icon animations |
| `glowHover` | Add glow shadow | Hover effects |
| `buttonHover` | Scale + shadow button | Button interactions |
| `floatAnimation` | Up/down floating | Background elements |
| `cardStagger` | Stagger for cards | Card grid animations |

### Using Variants

```jsx
import { fadeIn, slideUp } from './animations/motionVariants';
import { motion } from 'framer-motion';

// With Framer Motion
<motion.div
  variants={fadeIn}
  initial="initial"
  animate="animate"
>
  Content
</motion.div>

// Stagger example
<motion.div
  variants={staggerContainer}
  initial="initial"
  whileInView="animate"
  viewport={{ once: true }}
>
  {items.map(item => (
    <motion.div key={item.id} variants={staggerItem}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

---

## Data Files

### profiles.js
**Purpose**: Stores coding platform profiles data

**Location**: `src/data/profiles.js`

**Edit**: Add/update the `codingProfiles` array with your profiles

### projects.js
**Purpose**: Stores project information

**Location**: `src/data/projects.js`

**Edit**: Add/update the `projects` array with your projects

---

## Page Components

### Home
**File**: `src/pages/Home.jsx`

Main page that combines all components.

**Sections**:
1. Hero (Hero component)
2. Tech Stack (Marquee)
3. Coding Profiles
4. GitHub Stats
5. Projects
6. CTA Section
7. Footer

---

## Global Styles

**File**: `src/index.css`

Contains:
- Tailwind CSS imports
- Custom animations (blob, float, shimmer)
- Scrollbar styling
- Typography utilities
- Glass morphism effects
- Accessibility preferences

---

## Tips & Best Practices

### ✅ Do's
- Use variants from `motionVariants.js` for consistency
- Wrap lists in `SectionWrapper` for stagger effects
- Use `viewport={{ once: true }}` for scroll animations
- Test animations on mobile devices

### ❌ Don'ts
- Don't overuse animations (reduce motion for accessibility)
- Don't create animations with very fast speeds
- Don't forget to update all profile/project data
- Don't use real images before customizing

---

## Performance Tips

1. **Optimize Images**: Compress before using
2. **Lazy Load**: Use `loading="lazy"` for images
3. **Limit Animations**: Don't animate on every scroll
4. **Use will-change**: For frequently animated elements
5. **Build for Production**: Always use `npm run build`

---

**For more help, reference the README.md and QUICKSTART.md files!**
