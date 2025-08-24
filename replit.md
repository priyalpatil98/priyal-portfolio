# Portfolio Website

## Overview

This is a modern, professional portfolio website for Priyal Patil, a Cloud & DevOps Engineer. The application is built as a single-page React application with a Node.js/Express backend, featuring a fully responsive design with dark/light mode support. The site showcases professional experience, technical skills, projects, and includes interactive sections for user engagement.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system
- **Routing**: wouter for client-side routing
- **State Management**: TanStack React Query for server state, React Context for theme management
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Development Setup**: Hot module replacement via Vite middleware in development
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage)
- **API Structure**: RESTful API pattern with `/api` prefix routing
- **Static Serving**: Serves the React application in production

### Database Schema
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Basic user management with UUID primary keys
- **Migration System**: Drizzle Kit for database migrations
- **Current Implementation**: In-memory storage for development, PostgreSQL schema ready for production

### Styling and Theming
- **Design System**: Custom Tailwind configuration with CSS variables
- **Theme Support**: Light/dark mode with system preference detection
- **Color Palette**: Blue primary colors with teal accents
- **Typography**: Inter font family for modern aesthetics
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts

### Component Architecture
- **UI Components**: Reusable components built on Radix UI primitives
- **Layout Components**: Navigation, sections, and footer components
- **Custom Components**: Animated background, typing animation, and smooth scrolling
- **Accessibility**: ARIA-compliant components with keyboard navigation support

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database driver for Neon
- **drizzle-orm**: Type-safe ORM with excellent TypeSQL support
- **@tanstack/react-query**: Server state management and caching
- **express**: Node.js web application framework

### UI and Styling
- **@radix-ui/react-***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant API for component styling
- **clsx**: Conditional className utility

### Development Tools
- **vite**: Build tool and development server
- **typescript**: Static type checking
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Replit development integration

### Form and Validation
- **react-hook-form**: Performant form library with minimal re-renders
- **@hookform/resolvers**: Form validation resolvers
- **drizzle-zod**: Schema validation integration between Drizzle and Zod

### Additional Libraries
- **wouter**: Minimalist routing for React
- **date-fns**: Modern date utility library
- **cmdk**: Command palette component
- **embla-carousel-react**: Carousel/slider component
- **lucide-react**: SVG icon library