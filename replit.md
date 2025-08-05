# Learning Management System (LMS)

## Overview

This is a modern learning management system built with React, Express, and PostgreSQL. The application provides a platform for students to browse and enroll in courses, track their learning progress, and watch educational videos. It features a clean, responsive design using shadcn/ui components and Tailwind CSS for styling.

## User Preferences

Preferred communication style: Simple, everyday language.
Design preferences: Modern, stylish interfaces with gradients and interactive elements.

## Recent Changes

### August 5, 2025
- **Black Page Enhancement**: Improved the black page (/black) with pure black background (#000000) and enhanced styling
- **Home Page Modernization**: Complete redesign with modern gradient backgrounds, improved typography, interactive cards, and statistics section
- **Visual Improvements**: Added hover effects, animations, floating elements, and professional color schemes
- **Project Packaging**: Created compressed archive (sharif-learning-platform.tar.gz) for GitHub upload

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: TanStack Query for server state management and caching
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Session Management**: Express sessions with PostgreSQL session store
- **API Design**: RESTful API with JSON responses
- **Error Handling**: Centralized error handling middleware
- **Development**: Hot reload with Vite integration in development mode

### Data Storage
- **Primary Database**: PostgreSQL with Neon serverless hosting
- **Schema Management**: Drizzle migrations for database schema versioning
- **In-Memory Storage**: Fallback memory storage implementation for development/testing
- **Session Storage**: PostgreSQL-backed session storage using connect-pg-simple

### Component Architecture
- **Design System**: Consistent component library with variants and theming
- **Layout**: Responsive design with mobile-first approach
- **Navigation**: Sticky header with mobile hamburger menu
- **Content Display**: Card-based layouts for courses and progress tracking

### Key Features
- **Course Management**: Browse courses with filtering and search capabilities
- **Video Integration**: Embedded YouTube videos for course content
- **Progress Tracking**: User enrollment and completion tracking
- **Responsive Design**: Mobile and desktop optimized layouts
- **User Experience**: Toast notifications and loading states

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting for production data storage
- **Drizzle Kit**: Database migration and schema management tools

### UI and Styling
- **Radix UI**: Headless UI components for accessibility and behavior
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component library built on Radix UI

### Development Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration

### Video and Media
- **YouTube**: Embedded video player for course content delivery
- **Unsplash**: Stock images for course thumbnails and hero sections

### Additional Libraries
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling and validation
- **Zod**: Schema validation for forms and API data
- **date-fns**: Date manipulation and formatting utilities
- **Class Variance Authority**: Type-safe component variants