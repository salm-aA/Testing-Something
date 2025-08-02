# Hello Hero Craft

A modern React + TypeScript application with improved layout centering and smooth scroll functionality.

## Features

- 🎯 **Better Centering**: Improved layout with flexbox centering for perfect alignment
- 🌊 **Smooth Scrolling**: CTA buttons with smooth scroll behavior to different sections
- 📱 **Responsive Design**: Mobile-first approach with responsive breakpoints
- 🎨 **Modern UI**: Beautiful animations and hover effects
- 🌙 **Dark Mode Support**: Automatic dark mode based on user preferences
- ⚡ **Fast Development**: Built with Vite for lightning-fast hot reload
- 🔒 **Type Safety**: Full TypeScript support for better development experience

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

## Key Improvements

### Better Centering
- Added `display: flex`, `justify-content: center`, and `align-items: center` to the root container
- Implemented `min-height: 100vh` for full viewport height
- Responsive padding adjustments for different screen sizes

### Smooth Scroll Functionality
- Global `scroll-behavior: smooth` in HTML
- JavaScript-powered smooth scrolling for CTA buttons
- Multiple content sections with scroll targets
- Scroll progress indicator for better UX

### Enhanced User Experience
- Hover animations on buttons and cards
- Focus styles for accessibility
- Responsive typography with `clamp()` functions
- Modern gradient backgrounds and shadows

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Technologies Used

- React 18
- TypeScript
- Vite
- CSS3 with modern features
- ESLint for code quality
