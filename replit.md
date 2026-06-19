# Golden Ratio Face Analysis

## Overview

This is an AI-powered facial proportion analysis web application that evaluates how closely a person's facial features align with the golden ratio (φ = 1.618). The application uses MediaPipe's FaceMesh for real-time face detection with 468 facial landmarks, performs mathematical calculations on facial measurements, and provides detailed scoring with visual feedback. Users can analyze faces through camera capture or image upload, receiving comprehensive breakdowns of various facial proportions including face dimensions, eye spacing, nose width, and other key measurements.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript running on Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing (single-page application with home and 404 pages)
- **UI Component Library**: Radix UI primitives with custom shadcn/ui components following a "New York" style
- **Styling**: Tailwind CSS with custom design system featuring dark/light theme support
- **Animation**: Framer Motion for smooth transitions and visual feedback
- **State Management**: TanStack Query (React Query) for server state and data fetching
- **Form Handling**: React Hook Form with Zod schema validation via @hookform/resolvers

**Design System**:
- Custom color scheme with golden accents (amber/yellow tones) reflecting the golden ratio theme
- Typography: Inter for UI/body text, Playfair Display for headings and accent text
- Spacing system based on Tailwind units (4, 6, 8, 12, 16) for consistent rhythm
- Hybrid approach combining Material Design patterns with custom scientific visualization components

**Key Features**:
- Real-time camera capture with live face detection
- Image upload with drag-and-drop support
- Visual canvas overlay showing facial landmarks and measurement lines
- Animated score displays with progress indicators
- Expandable measurement cards with detailed breakdowns
- Educational accordion section explaining the golden ratio
- Responsive design with mobile-first approach

### Backend Architecture
- **Framework**: Express.js with TypeScript in ES Module format
- **Server**: HTTP server created with Node's native `http` module
- **File Upload**: Multer middleware for handling multipart/form-data with memory storage
- **Image Processing**: Sharp for optimizing uploaded images (resize to 800x800, JPEG conversion, 85% quality)
- **Data Storage**: In-memory storage implementation (MemStorage class) for user data and analysis results
- **Build System**: ESbuild for server bundling, Vite for client bundling
- **Development**: TSX for running TypeScript directly in development mode

**API Endpoints**:
- `POST /api/upload`: Accepts image file, optimizes it, returns base64-encoded result
- Static file serving for production builds

**Architecture Patterns**:
- Storage abstraction layer (IStorage interface) allowing future database implementations
- Middleware-based request handling with custom logging
- Raw body capture for webhook support
- Error handling with structured JSON responses

### Face Detection & Analysis
- **Face Detection**: MediaPipe FaceMesh library loaded via CDN (468 landmark points)
- **Client-Side Processing**: All facial measurements and golden ratio calculations performed in browser
- **Golden Ratio Calculator**: Custom algorithm comparing facial proportions to φ = 1.618
  - Measures: face height/width ratio, facial thirds (forehead-eyes-nose-mouth-chin), eye distance, nose width, mouth width
  - Scoring: Deviation-based scoring system (0-100) for each measurement
  - Overall verdict: Categorized as excellent/good/average/below_average based on aggregate scores

**Measurement Methodology**:
- Extracts specific landmark points for key facial features
- Calculates distances using Euclidean distance formula
- Compares ratios to golden ratio constant
- Generates detailed measurement objects with pixel values, calculated ratios, deviations, and scores

### Data Schema & Validation
- **Schema Definition**: Drizzle ORM with PostgreSQL dialect for type-safe database schemas
- **Runtime Validation**: Zod schemas for API request/response validation
- **Type Safety**: Shared TypeScript types between client and server via `@shared` directory

**Key Schemas**:
- Users: ID, username, password (for future authentication)
- Analysis Results: ID, overall score, verdict, measurements array, timestamp, optional image data
- Measurements: Name, description, pixel values, formula, calculated ratio, golden ratio, deviation, score
- Landmark Points: X, Y, Z coordinates for 3D facial mapping

### Build & Deployment
- **Development**: Concurrent Vite dev server with HMR for client, TSX for hot-reloading server
- **Production Build**: 
  - Client: Vite build outputs to `dist/public`
  - Server: ESbuild bundles server code to single `dist/index.cjs` file
  - Selected dependencies bundled to reduce syscalls and improve cold start times
- **Database Migrations**: Drizzle Kit for schema management with PostgreSQL
- **Environment**: DATABASE_URL required for production PostgreSQL connection

## External Dependencies

### Core Libraries
- **React Ecosystem**: React 18, React DOM, TanStack Query for state management
- **UI Framework**: Radix UI primitives (20+ components), shadcn/ui component patterns
- **Styling**: Tailwind CSS, class-variance-authority for component variants, clsx for class merging
- **Animation**: Framer Motion for transitions and gesture handling
- **Routing**: Wouter for lightweight SPA routing

### Backend Services
- **Database**: PostgreSQL (configured via Drizzle ORM, not yet fully integrated)
- **ORM**: Drizzle ORM with drizzle-zod for schema-to-Zod conversion
- **File Handling**: Multer for multipart uploads, Sharp for image optimization
- **Session Management**: Express-session with connect-pg-simple for PostgreSQL session store (configured but minimal usage)

### Face Detection
- **MediaPipe FaceMesh**: Loaded from CDN (https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh)
- Provides 468 facial landmark detection with high accuracy
- Runs entirely client-side using WebAssembly and WebGL

### Development Tools
- **Build Tools**: Vite (client bundler), ESbuild (server bundler), TSX (TypeScript execution)
- **Type Checking**: TypeScript 5.x with strict mode enabled
- **Code Quality**: Path aliases for clean imports (@/, @shared/, @assets/)
- **Replit Integration**: Custom Replit plugins for runtime error overlays and dev banners

### Fonts & Assets
- **Google Fonts**: Inter (weights 400, 500, 600, 700), Playfair Display (weights 600, 700)
- **Icons**: Lucide React icon library for consistent iconography

### Future Integration Points
- Database connection currently configured but using in-memory storage
- User authentication structure present but not implemented
- Analysis result persistence ready for PostgreSQL integration
- Session management infrastructure in place for future user sessions