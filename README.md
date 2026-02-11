# MechViz - Interactive Mechanics Visualizer

MechViz is a modern, full-stack educational platform for visualizing physics concepts. Built with Next.js 14, TypeScript, Tailwind CSS, and Prisma.

## Feature

- **Interactive Modules**:
  - **Inclined Plane**: Visualize forces on a ramp with adjustable mass, angle, and friction.
  - **Atwood Machine**: Simulate coupled motion of two masses on a pulley.
- **Real-time Visualization**: dynamic SVG diagrams and framer-motion animations.
- **User Dashboard**: Save problem states and track progress.
- **AI Explanations**: (Optional) Get conceptual explanations for current problem states using OpenAI.
- **Authentication**: Secure login with NextAuth (Google & Credentials).

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS, Shadcn/UI
- **Database**: PostgreSQL (Prisma ORM)
- **Auth**: NextAuth.js (v5)
- **Animation**: Framer Motion

## Getting Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/mechviz.git
   cd mechviz
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy `.env.example` to `.env` and fill in the values:
   ```bash
   cp .env.example .env
   ```
   
   - `DATABASE_URL`: Connection string for PostgreSQL (e.g., from Neon or Supabase).
   - `AUTH_SECRET`: Generate using `npx auth secret` or `openssl rand -base64 32`.
   - `AUTH_GOOGLE_ID` & `AUTH_GOOGLE_SECRET`: From Google Cloud Console (for OAuth).
   - `OPENAI_API_KEY`: (Optional) For AI explanation features.

4. **Initialize Database**:
   ```bash
   npx prisma generate
   # If you have a working DB connection:
   # npx prisma db push
   ```

5. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000`.

## Deployment (Vercel)

1. **Push to GitHub**: Commit your changes and push to a new repository.
2. **Import to Vercel**: Go to Vercel Dashboard -> Add New Project -> Import from GitHub.
3. **Environment Variables**: passing the same variables from your `.env` file to Vercel Project Settings.
4. **Database**: 
   - Use [Neon](https://neon.tech) or [Supabase](https://supabase.com) for a serverless PostgreSQL database.
   - Get the connection string and set it as `DATABASE_URL` in Vercel.
5. **Deploy**: Click Deploy. Vercel will automatically build and serve the app.

## Project Structure

- `/app`: Next.js App Router pages and API routes.
- `/components`:
  - `/modules`: Interactive physics components (InclinedPlane, Atwood).
  - `/ui`: Reusable UI components (Shadcn).
- `/hooks`: Physics logic separated from UI (useInclinedPlane, useAtwoodMachine).
- `/lib`: Utilities (prisma, utils).
- `/prisma`: Database schema.

## License

MIT
