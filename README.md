# React + Vite Portfolio

My personal portfolio built with React and Vite because apparently WordPress wasn't "developer" enough.

**Live Demo:** https://portfolio-dixit.vercel.app/

*(Go ahead, judge my design choices. I can take it.)* 😎

---

## What's This?

This is my portfolio website showcasing projects I've built, skills I have (or claim to have), and a contact form that may or may not actually work depending on when you're reading this.

Built with React + Vite for that sweet, sweet instant refresh experience. Because waiting 3 seconds for a page reload in 2025? Absolutely unacceptable.

---

## Tech Stack

- **React** - Because everyone's using it and I want to stay employed
- **Vite** - Lightning fast dev server (no more waiting for Webpack to wake up)
- **Vercel** - One-click deployment that actually works ✨
- **ESLint** - Keeping my code slightly less terrible
- **Pure determination** - Not listed in package.json but definitely required

---

## Quick Start

```bash
# Clone this bad boy
git clone <your-repo-url>

# Install dependencies (grab coffee, this takes a minute)
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

**That's it.** No Docker. No Kubernetes. No CI/CD pipeline that requires a PhD to understand. Just pure, simple web development.

---

## Project Structure

```
src/
├── components/     # Reusable stuff
├── pages/         # Different sections
├── assets/        # Images that looked better in Figma
└── App.jsx        # Where the magic happens
```

Organized? Debatable. Functional? Absolutely.

---

## Features

✓ Responsive design (works on your phone, your tablet, your smart fridge)  
✓ Fast loading times (thanks Vite)  
✓ Smooth animations (because we're fancy like that)  
✓ Contact form (may reach me, may go into the void)  
✓ Project showcase (proof I can actually code)  
✓ About section (where I pretend to be interesting)  

---

## Why Vite Instead of Create-React-App?

Because CRA is slower than my motivation on Monday mornings. Vite gives you:
- **Instant server start** - Like, actually instant
- **Lightning-fast HMR** - See changes before you finish typing
- **Optimized builds** - Smaller bundles, happier users
- **Modern by default** - ES modules, native browser features

Plus, CRA is basically abandoned at this point. RIP old friend. 🪦

---

## Available Plugins

Currently using `@vitejs/plugin-react` which uses Babel for Fast Refresh. If you want to live dangerously, you can switch to:

- **[@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc)** - Uses SWC instead of Babel (allegedly faster, I haven't tested it because this already works)

Choose your own adventure. I'm not your mom.

---

## About React Compiler

The React Compiler is NOT enabled here because it impacts dev and build performance. If you want to enable it anyway (brave soul), check [the official docs](https://react.dev/learn/react-compiler/installation).

Spoiler: You probably don't need it for a portfolio site. But who am I to stop you from over-engineering? 🤷

---

## ESLint Configuration

Currently running basic ESLint rules to keep the code from completely falling apart. 

**Want TypeScript?** Check out the [official TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) and integrate it yourself. It's a whole thing involving `typescript-eslint` and questionable life choices.

I didn't use TypeScript because this project was supposed to take a weekend, not a week.

---

## Deployment

Deployed on Vercel because:
1. It's free (for now)
2. Auto-deploys from GitHub (lazy developer approved)
3. Actually works without mysterious configuration errors

```bash
# Connect to Vercel
npm i -g vercel
vercel

# Or just push to GitHub and let Vercel do its thing
```

---

## Known Issues

- Some animations might be janky on older devices (sorry, not sorry)
- Contact form submissions might disappear into the void (working on it)
- Dark mode toggle exists but may or may not remember your preference
- Some images load slowly because I refused to optimize them properly
- The "Hire Me" button is very optimistic

---

## Contributing

Found a typo? A bug? A crime against CSS? Feel free to open an issue.

Want to submit a PR? Go for it. Just keep it reasonable. No adding Redux for state that could be handled by a single `useState`.

---

## License

MIT - Do whatever you want with this code. Build your own portfolio. Steal my design. I don't care. Just maybe don't copy my face. That'd be weird.

---

## Final Thoughts

This portfolio represents countless hours of:
- Coding
- Debugging
- Googling "why doesn't CSS work"
- Rewriting the About section 47 times
- Overthinking color schemes
- Questioning my career choices

If you made it this far in the README, you're either:
1. Really interested in my code (thanks!)
2. Avoiding actual work (same)
3. A recruiter (please hire me)

**Built with caffeine and existential dread.** ☕

---

**Last Updated:** December 2025  
**Status:** Perpetually "almost done"  
**Bugs:** Yes
