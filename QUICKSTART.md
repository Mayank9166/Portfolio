# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Add Your Information

**Open and edit these files:**

1. **src/components/Hero.jsx**
   - Replace "Your Name" with your actual name (line ~81)
   - Update the roles array (line ~8-13) with your roles

2. **src/data/profiles.js**
   - Update your LeetCode, CodeChef, GeeksforGeeks, and GitHub usernames

3. **src/data/projects.js**
   - Add your 3-6 best projects
   - Include project images, descriptions, tech stack, and live links

4. **src/components/GithubStats.jsx**
   - Replace "yourname" with your GitHub username in all three stats image URLs

5. **src/pages/Home.jsx**
   - Update the email in the CTA section (line ~186)
   - Update footer information (lines ~197-208)

### Step 3: Start Development Server
```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## 🎨 Key Customization Points

### Hero Title & Roles
Edit [src/components/Hero.jsx](src/components/Hero.jsx) line 8-13:
```jsx
const roles = [
  "Your First Role",
  "Your Second Role",
  "Your Third Role",
];
```

### Adding Projects
Edit [src/data/projects.js](src/data/projects.js):
- Add new project objects to the array
- Include: title, description, image, technologies, liveLink, githubLink

### Updating Colors
Edit [tailwind.config.js](tailwind.config.js):
```js
theme: {
  extend: {
    colors: {
      primary: '#your-color',
    }
  }
}
```

### Changing Animation Speed
Modify animation properties in components:
```jsx
transition={{ duration: 0.6 }} // Change this value
```

## 🚢 Deployment

### Vercel (Easiest)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Push to GitHub
2. Connect repo to Netlify
3. Auto-deploys on push

### GitHub Pages
```bash
npm run build
git add dist/
git commit -m "Deploy"
git push
```

## 🔗 Important Links to Update

- Social media links (Hero section)
- Project demo URLs
- GitHub profile link
- LinkedIn profile link
- Email address
- Coding platform usernames

## 💡 Pro Tips

1. **Images**: Use high-quality, optimized images (compress beforehand)
2. **Projects**: Feature your best 3-6 projects to start
3. **Mobile**: Test on mobile devices - use browser dev tools
4. **Dark Mode**: Test both light and dark modes
5. **Performance**: Use `npm run build` and check bundle size

## 🆘 Common Issues

**Issue**: Typewriter animation not working
- **Solution**: Check if Framer Motion is installed (`npm list framer-motion`)

**Issue**: Images not showing
- **Solution**: Verify image URLs are correct and public

**Issue**: GitHub stats showing as 404
- **Solution**: Replace "yourname" with actual GitHub username

**Issue**: Dark mode not working
- **Solution**: Browser might be in light mode - check OS settings

## 📚 Component Documentation

### Hero Component
- Displays your name, roles, and CTA buttons
- Features animated background circles
- Includes social media links

### AnimatedText Component
- Typewriter effect with customizable speed
- Blinking cursor animation
- Infinite loop through text array

### Marquee Component
- Infinite horizontal scrolling
- Pause on hover
- Gradient fade effects

### Projects Component
- Grid layout with hover overlay
- Project image, title, description
- Technology badges
- Links to live demo and GitHub

### CodingProfiles Component
- Cards for LeetCode, CodeChef, GeeksforGeeks, GitHub
- Hover glow effect
- Profile stats display

### GithubStats Component
- Lazy loaded GitHub stat images
- Responsive layout
- Fade-in animation on scroll

## 🎯 Next Steps

1. Customize with your information
2. Test responsive design
3. Deploy to Vercel/Netlify
4. Share your portfolio!

---

**Happy Coding! 🚀**
