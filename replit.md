# Overview

This is a personal portfolio website built as a full-stack application showcasing Evgenii Khmelev's professional profile. The application serves as a modern CV/resume website with a contact form functionality, featuring information about skills, experience, and personal details. Built with React frontend and Express.js backend, it demonstrates full-stack development capabilities while providing a clean, professional presentation of the developer's profile.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using React with TypeScript and follows a component-based architecture. It uses Vite as the build tool and development server for fast compilation and hot reloading. The UI components are built with shadcn/ui component library based on Radix UI primitives, providing a consistent design system with Tailwind CSS for styling.

**Key architectural decisions:**
- **Component structure**: Organized into reusable UI components (`/components/ui/`) and page-specific components (`/components/`)
- **Routing**: Uses Wouter for lightweight client-side routing
- **State management**: React Query (TanStack Query) for server state management and caching
- **Form handling**: React Hook Form with Zod validation for type-safe form management
- **Styling**: Tailwind CSS with CSS variables for consistent theming and responsive design

## Backend Architecture
The backend is a minimal Express.js server that handles API routes and serves the static frontend assets. It implements a simple REST API for contact form submissions with validation and storage.

**Key architectural decisions:**
- **API structure**: RESTful endpoints under `/api` prefix
- **Validation**: Zod schemas for request validation with shared types between frontend and backend
- **Storage**: Currently uses in-memory storage (MemStorage) for contact messages, designed to be easily swapped for database storage
- **Development setup**: Vite integration for development with HMR support

## Data Storage
The application currently uses an in-memory storage implementation for contact form submissions. The storage layer is abstracted through an interface (`IStorage`) allowing for easy migration to persistent storage solutions.

**Storage design:**
- **Interface-based**: Storage operations defined through `IStorage` interface
- **Type safety**: Uses shared Drizzle schemas for data validation
- **Scalability**: Designed to easily switch from memory storage to database storage

## Database Schema
The application includes Drizzle ORM configuration for PostgreSQL database setup, though currently using memory storage. The schema defines a contact messages table with proper validation and type definitions.

**Schema features:**
- **Contact messages**: Stores name, email, subject, message, and timestamp
- **Validation**: Zod schemas for both database and API validation
- **Type generation**: Drizzle generates TypeScript types from schema definitions

# External Dependencies

## UI and Styling
- **shadcn/ui**: Component library built on Radix UI primitives for accessible, customizable components
- **Tailwind CSS**: Utility-first CSS framework for responsive design and consistent styling
- **Radix UI**: Headless UI components providing accessibility features and consistent behavior
- **Lucide React**: Icon library for consistent iconography throughout the application

## Frontend Libraries
- **React**: Core frontend framework with TypeScript support
- **Wouter**: Lightweight routing library for single-page application navigation
- **TanStack Query**: Server state management and caching for API interactions
- **React Hook Form**: Form state management with performance optimization
- **Zod**: Schema validation library for type-safe data validation

## Backend Libraries
- **Express.js**: Web framework for API server and static file serving
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL support
- **Neon Database**: PostgreSQL-compatible serverless database (configured but not actively used)

## Development Tools
- **Vite**: Build tool and development server with fast HMR and optimized production builds
- **TypeScript**: Type safety across the entire application stack
- **ESBuild**: Fast JavaScript bundler for server-side code compilation
- **PostCSS**: CSS processing for Tailwind CSS integration

## Deployment and Hosting
- **Replit**: Development environment with integrated hosting capabilities
- **Static asset serving**: Express.js serves built frontend assets in production
- **Environment configuration**: Support for development and production environments