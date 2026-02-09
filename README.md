# Animated Developer Portfolio

A modern, fully responsive developer portfolio built with React.js, Tailwind CSS, and Framer Motion. Features smooth animations, clean UI, and interactive components.

## 🎨 Features

- **Modern Design**: Clean, minimal, professional UI with glassmorphism effects
- **Smooth Animations**: Non-distracting Framer Motion animations throughout
- **Fully Responsive**: Works seamlessly on mobile, tablet, and desktop
- **Dark Mode**: Built-in dark mode support with smooth transitions
- **Reusable Components**: Well-structured, reusable React components
- **TypeWriter Text**: Animated typewriter effect for role cycling
- **Tech Stack Marquee**: Infinite scrolling marquee with tech stack
- **Animated Cards**: Hover effects and staggered entrance animations
- **GitHub Integration**: Embedded GitHub stats and streaks
- **Project Showcase**: Interactive project grid with live demo links

## 📁 Project Structure

```
src/
├── components/
│   ├── Hero.jsx           # Hero section with typewriter animation
│   ├── AnimatedText.jsx   # Reusable typewriter component
│   ├── Marquee.jsx        # Infinite scrolling marquee
│   ├── CodingProfiles.jsx # Coding platform profile cards
│   ├── GithubStats.jsx    # Embedded GitHub statistics
│   ├── Projects.jsx       # Project showcase grid
│   └── SectionWrapper.jsx # Animated section wrapper
├── animations/
│   └── motionVariants.js  # Reusable Framer Motion variants
├── data/
│   ├── profiles.js        # Coding profiles data
│   └── projects.js        # Projects data
├── pages/
│   └── Home.jsx           # Main home page
├── App.jsx                # Root app component
├── main.jsx               # React entry point
└── index.css              # Global styles with Tailwind

```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm or yarn

### Installation

1. **Clone or navigate to the project**
```bash
cd Portfolio
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The application will open at `http://localhost:3000`

### Customization

**Update your personal information:**

1. **Hero Section** - Edit [src/components/Hero.jsx](src/components/Hero.jsx)
   - Change "Your Name" to your name
   - Update the roles array with your roles
   - Update social links in the social section

2. **Coding Profiles** - Edit [src/data/profiles.js](src/data/profiles.js)
   - Add your LeetCode, CodeChef, GeeksforGeeks, GitHub usernames
   - Update profile links

3. **GitHub Stats** - Edit [src/components/GithubStats.jsx](src/components/GithubStats.jsx)
   - Replace `yourname` with your GitHub username

4. **Projects** - Edit [src/data/projects.js](src/data/projects.js)
   - Add your projects with images, descriptions, tech stacks, and links

5. **Footer & Meta** - Edit [src/pages/Home.jsx](src/pages/Home.jsx)
   - Update footer information
   - Edit [index.html](index.html) for meta tags and title

## 🎬 Animation Variants

The `motionVariants.js` file includes pre-built Framer Motion variants:

- **fadeIn** - Simple opacity transition
- **slideUp/slideLeft/slideRight** - Directional slide animations  
- **scaleOnHover** - Scales element on hover
- **staggerContainer/staggerItem** - Staggered animations for lists
- **bounceIn** - Spring-based bounce animation
- **textReveal** - Letter-by-letter text animation
- **glowHover** - Glowing shadow effect
- **rotateAnimation** - Continuous rotation
- **floatAnimation** - Floating up and down

## 🎨 Customization Guide

### Colors

Edit `tailwind.config.js` to customize color scheme:

```js
colors: {
  dark: {
    900: '#111827', // Your custom color
  }
}
```

### Animations

Modify animation speeds in component files or create new variants in `motionVariants.js`.

### Spacing & Typography

Update values in `tailwind.config.js`:
```js
extend: {
  fontSize: { /* ... */ },
  spacing: { /* ... */ },
}
```

## 📦 Build for Production

```bash
npm run build
```

Output files will be in the `dist/` directory.

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Push code to GitHub
2. Connect repository to Netlify
3. Auto-deploy on push

### Traditional Hosting
1. Run `npm run build`
2. Upload `dist/` folder to your hosting provider

## 🛠️ Technology Stack

- **React 18** - UI library
- **Framer Motion 10** - Animation library
- **Tailwind CSS 3** - Utility-first CSS
- **Vite 4** - Fast build tool
- **JavaScript ES6+** - Modern JavaScript

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## ✨ Performance Tips

1. **Lazy Load Images**: Images are loaded on viewport visibility
2. **Optimized Animations**: Use `will-change` for better performance
3. **Production Build**: Always use `npm run build` for production
4. **Image Optimization**: Compress images before adding to projects

## 🔧 Troubleshooting

**Animations not working?**
- Check if Framer Motion is installed: `npm list framer-motion`
- Ensure JavaScript is enabled in browser

**Dark mode not switching?**
- Check browser console for errors
- Verify Tailwind dark mode is enabled in config

**Images not loading?**
- Verify image URLs are correct
- Check CORS settings if using external images

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork, modify, and use this portfolio as your own!

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review component documentation in comments
3. Check Framer Motion & Tailwind CSS documentation

---

**Made with ❤️ using React, Framer Motion & Tailwind CSS**
