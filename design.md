# Design Style Guide - Tom Rynn Personal Website

## Design Philosophy

### Visual Language
**Editorial Minimalism with Technical Precision**
- Inspired by contemporary design publications like Kinfolk and Wired
- Clean, uncluttered layouts that let content breathe
- Strategic use of white space to create visual hierarchy
- Technical aesthetic that reflects analytical mindset
- Sophisticated color palette that conveys professionalism and creativity

### Typography Strategy
**Primary Typeface**: Playfair Display (Serif)
- Used for headings and emphasis
- Conveys sophistication and academic rigor
- Creates strong visual impact

**Secondary Typeface**: Inter (Sans-serif)
- Used for body text and UI elements
- Excellent readability across devices
- Modern, clean appearance
- Technical precision that matches skill set

**Monospace**: JetBrains Mono
- Used for code snippets and technical details
- Reinforces technical competency
- Creates visual contrast with other typefaces

### Color Palette
**Primary Colors**:
- Charcoal (#2C2C2C) - Main text, strong contrast
- Warm White (#FAFAFA) - Background, clean canvas
- Sage Green (#7A8471) - Accent color, natural/scientific feel

**Secondary Colors**:
- Soft Blue (#6B7AA0) - Technology/science association
- Warm Gray (#8B8680) - Subtle elements, borders
- Cream (#F5F3F0) - Section backgrounds, gentle contrast

**Accent Colors**:
- Copper (#B87333) - Highlights, call-to-action elements
- Deep Teal (#4A6741) - Success states, positive interactions

### Layout Principles
- **Grid System**: 12-column responsive grid
- **Spacing**: 8px base unit system for consistent rhythm
- **Breakpoints**: Mobile-first approach with fluid scaling
- **Content Width**: Maximum 1200px for optimal readability
- **Vertical Rhythm**: 1.6 line height for body text

## Visual Effects & Animation

### Core Libraries Integration
- **Anime.js**: Smooth micro-interactions and page transitions
- **ECharts.js**: Interactive skills visualization and data charts
- **Typed.js**: Typewriter effects for dynamic text
- **Splitting.js**: Advanced text animations and reveals
- **p5.js**: Creative coding background effects
- **Pixi.js**: High-performance visual effects

### Animation Strategy
**Micro-interactions**:
- Button hover states with subtle scale and shadow changes
- Form field focus animations with color transitions
- Navigation item hover effects with underline animations

**Page Transitions**:
- Smooth fade-in animations for content sections
- Staggered animations for list items and cards
- Parallax scrolling effects for hero sections

**Data Visualization**:
- Animated chart reveals with easing functions
- Interactive hover states for skills radar
- Smooth transitions between different data views

### Background Effects
**Primary**: Subtle particle system using p5.js
- Floating geometric shapes representing data points
- Gentle movement suggesting analytical thinking
- Color-matched to palette for cohesive feel

**Secondary**: Gradient overlays with low opacity
- Creates depth without overwhelming content
- Responds to scroll position for dynamic feel

### Interactive Elements
**Skills Dashboard**:
- Radar chart with smooth hover animations
- Color-coded categories with consistent palette
- Animated transitions between skill details

**Project Timeline**:
- Horizontal timeline with animated markers
- Expandable cards with smooth height transitions
- Filter animations with staggered reveals

**Contact Form**:
- Real-time validation with color-coded feedback
- Smooth focus states and error animations
- Success confirmation with celebratory micro-animation

## Responsive Design Strategy

### Mobile-First Approach
- Base styles optimized for mobile devices
- Progressive enhancement for larger screens
- Touch-friendly interactive elements (44px minimum)
- Optimized typography scaling

### Breakpoint System
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px - 1200px
- **Large Desktop**: 1200px+

### Content Adaptation
- Skills visualization adapts to vertical layout on mobile
- Project timeline transforms to vertical stack
- Navigation collapses to hamburger menu
- Typography scales appropriately for readability

## Accessibility Considerations
- **Color Contrast**: Minimum 4.5:1 ratio for all text
- **Focus Indicators**: Clear, high-contrast focus states
- **Motion Preferences**: Respect prefers-reduced-motion
- **Screen Readers**: Proper semantic HTML and ARIA labels
- **Keyboard Navigation**: Full keyboard accessibility for all interactions