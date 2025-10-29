# PadelClub - React.js Project Structure

## 🎯 Overview
A modern, responsive React.js web application for a premium padel tennis facility. Built with TypeScript, Tailwind CSS, Framer Motion animations, and Three.js 3D elements.

## 📁 Project Structure

```
src/
├── assets/                  # Static assets (images)
│   ├── hero-court.jpg      # Hero section image
│   ├── court-indoor.jpg    # Indoor court images
│   ├── court-outdoor.jpg   # Outdoor court images
│   └── court-vip.jpg       # VIP court images
│
├── components/
│   ├── Layout/             # Layout components
│   │   ├── Navbar.tsx     # Main navigation with mobile menu
│   │   ├── Footer.tsx     # Site footer
│   │   ├── BackToTop.tsx  # Floating back-to-top button
│   │   └── LoadingSpinner.tsx # Page loading indicator
│   │
│   ├── 3D/                # 3D components
│   │   └── Court3D.tsx   # Interactive 3D court visualization
│   │
│   ├── Shared/            # Reusable components
│   │   ├── CourtCard.tsx       # Court display card
│   │   ├── TestimonialCard.tsx # Testimonial card
│   │   └── FeatureCard.tsx     # Feature card
│   │
│   └── ui/                # shadcn/ui components
│       └── [various]      # Button, Card, Input, etc.
│
├── pages/                 # Page components
│   ├── Home.tsx          # Homepage with hero, features, testimonials
│   ├── About.tsx         # About page with story & values
│   ├── Courts.tsx        # Courts listing & details
│   ├── Booking.tsx       # Booking form & system
│   ├── Contact.tsx       # Contact form & info
│   └── NotFound.tsx      # 404 error page
│
├── hooks/                # Custom React hooks
│   ├── use-mobile.tsx   # Mobile detection hook
│   └── use-toast.ts     # Toast notification hook
│
├── lib/                  # Utility functions
│   └── utils.ts         # Class name utilities
│
├── index.css            # Global styles & design system
├── App.tsx              # Main app component with routing
└── main.tsx             # Application entry point

```

## 🎨 Design System

### Colors (HSL Format)
- **Primary**: Teal blue (#1db5c4) - Main brand color
- **Secondary**: Green (#4ade80) - Accent color
- **Accent**: Orange (#f97316) - CTA color
- **Background**: Light gray (#fafafa)
- **Foreground**: Dark blue-gray (#1e293b)

### Gradients
- `gradient-hero`: Primary to secondary
- `gradient-card`: White to light blue
- `gradient-accent`: Orange gradient

### Shadows
- `shadow-soft`: Subtle elevation
- `shadow-medium`: Card elevation
- `shadow-large`: High elevation
- `shadow-glow`: Primary color glow

### Animations
- `animate-fade-in`: Fade in with slide up
- `animate-scale-in`: Scale in effect
- `animate-bounce-in`: Bounce entrance
- `animate-float`: Floating effect
- `hover-lift`: Lift on hover
- `hover-scale`: Scale on hover

## 🔧 Key Technologies

### Core
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router v6** - Routing

### Styling
- **Tailwind CSS** - Utility-first CSS
- **shadcn/ui** - Component library
- **Framer Motion** - Animations

### 3D Graphics
- **Three.js** - 3D rendering
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - 3D helpers

### State & Data
- **TanStack Query** - Server state management
- **React Hook Form** - Form handling
- **Zod** - Schema validation

## 🚀 Features

### 1. Responsive Design
- Mobile-first approach
- Breakpoints: mobile (< 768px), tablet (768px-1024px), desktop (> 1024px)
- Touch-friendly navigation

### 2. Smooth Animations
- Page transitions with Framer Motion
- Scroll-triggered animations
- Hover effects and micro-interactions
- Loading states

### 3. Interactive 3D Court
- Interactive 3D padel court model
- Orbit controls (drag to rotate, scroll to zoom)
- Real-time lighting and shadows

### 4. SEO Optimized
- Semantic HTML structure
- Meta tags for social sharing
- Descriptive alt texts
- Canonical URLs
- Mobile-friendly

### 5. User Experience
- Intuitive navigation
- Fast page loads with lazy loading
- Back-to-top button
- Toast notifications
- Form validation

## 📄 Page Descriptions

### Home (`/`)
- Hero section with stunning court imagery
- Feature cards showcasing facilities
- Interactive 3D court visualization
- Statistics section
- Customer testimonials
- CTA section

### About (`/about`)
- Company story and history
- Core values
- Mission statement
- Statistics showcase

### Courts (`/courts`)
- Grid of available courts
- Court types: Indoor, Outdoor, VIP
- Detailed court information
- Court features section
- Direct booking CTAs

### Booking (`/booking`)
- Step-by-step booking process
- Court selection
- Date/time picker
- Contact information form
- Booking confirmation

### Contact (`/contact`)
- Contact information cards
- Contact form
- Map/location display
- FAQ section

## 🎯 Component Architecture

### Layout Components
Wrap all pages and provide consistent structure:
- Sticky navigation with scroll effects
- Responsive footer with links and contact info
- Floating back-to-top button (appears on scroll)

### Shared Components
Reusable across pages:
- **CourtCard**: Displays court info with image, pricing, and CTA
- **FeatureCard**: Highlights features with icons
- **TestimonialCard**: Shows customer reviews

### 3D Components
- **Court3D**: Interactive Three.js scene with orbit controls

## 🔄 Routing

```tsx
/ → Home page
/about → About page
/courts → Courts listing
/booking → Booking form
/contact → Contact page
/* → 404 page
```

## 📱 Responsive Breakpoints

```css
sm: 640px   /* Small devices */
md: 768px   /* Tablets */
lg: 1024px  /* Laptops */
xl: 1280px  /* Desktops */
2xl: 1400px /* Large screens */
```

## 🎨 Custom Classes

### Utility Classes
- `.gradient-hero` - Hero gradient background
- `.gradient-card` - Card gradient background
- `.gradient-accent` - Accent gradient
- `.hover-lift` - Lift effect on hover
- `.hover-scale` - Scale effect on hover
- `.transition-smooth` - Smooth transitions

### Animation Classes
- All defined in `tailwind.config.ts`
- Used via `animate-*` classes
- Custom keyframe animations

## 🔧 Development

### Start Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🎯 Best Practices Implemented

1. **Component Composition**: Small, focused components
2. **Type Safety**: Full TypeScript coverage
3. **Design System**: Centralized theming in index.css
4. **Performance**: Lazy loading, code splitting
5. **Accessibility**: Semantic HTML, ARIA labels
6. **SEO**: Meta tags, structured data
7. **Mobile-First**: Responsive from the ground up
8. **Clean Code**: Consistent formatting, clear naming

## 🚀 Future Enhancements

- User authentication
- Real-time booking system
- Payment integration
- Member dashboard
- Tournament management
- Coach scheduling
- Mobile app

## 📝 Notes

- All images are AI-generated and optimized
- Forms use validation but need backend integration
- 3D scene is optimized for performance
- All animations respect `prefers-reduced-motion`
- Design system uses HSL colors for easy theming
