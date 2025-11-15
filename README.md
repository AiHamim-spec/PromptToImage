# PromptToImage

Full-stack TypeScript workspace for image generation from text prompts.

## Structure

This is a monorepo managed with npm workspaces containing:

- **packages/server** - Express.js API server
- **packages/client** - React + Vite frontend application

## Quick Start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy environment template:

   ```bash
   cp env.example .env
   ```

3. Start development servers:
   ```bash
   npm run dev
   ```

This will start both the client (http://localhost:5173) and server (http://localhost:3001) concurrently.

## Available Scripts

- `npm run dev` - Start both client and server in development mode
- `npm run build` - Build all packages
- `npm run lint` - Lint all packages
- `npm run lint:fix` - Fix linting issues
- `npm run format` - Format code with Prettier
- `npm run test` - Run tests for all packages

## Environment Variables

See `env.example` for all required environment variables including:

- `PORT` - Server port (default: 3001)
- `CLIENT_URL` - Frontend URL (default: http://localhost:5173)
- `REDIS_URL` - Redis connection string
- `GOOGLE_PROJECT_ID` - Google Cloud project ID
- `GOOGLE_APPLICATION_CREDENTIALS` - Path to service account key
- `IMAGEN_LOCATION` - Google Cloud region for Imagen API
- `GCS_BUCKET` - Google Cloud Storage bucket name

## Technology Stack

- **Frontend**: React 18, TypeScript, Vite
- **Backend**: Express.js, TypeScript, Node.js
- **Development**: ESLint, Prettier, Jest, Vitest
- **Infrastructure**: npm workspaces, Concurrently
