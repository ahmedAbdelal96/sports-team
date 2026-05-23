# Sports Team Manager

<p align="center">
  <a href="https://nextjs.org/" target="_blank">
    <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  </a>
  <a href="https://www.typescriptlang.org/" target="_blank">
    <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  </a>
  <a href="https://tailwindcss.com/" target="_blank">
    <img src="https://img.shields.io/badge/TailwindCSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  </a>
  <a href="https://next-auth.js.org/" target="_blank">
    <img src="https://img.shields.io/badge/Auth-111827?style=for-the-badge&logo=auth0&logoColor=white" alt="Authentication" />
  </a>
</p>

<p align="center">
  A modern multilingual sports management dashboard built with Next.js, TypeScript, Tailwind CSS, and a NestJS backend.
</p>

## Overview

Sports Team Manager is a feature-rich admin dashboard for managing a sports organization from one place. It is designed for Arabic and English users, supports role-based access, and connects to a companion backend API for data and file handling.

## Key Features

- Multilingual UI with Arabic and English support
- Authentication flow with login, forgot password, reset password, and user activation
- Role and permission management
- Dashboard analytics and reporting views
- Management screens for:
  - Sports
  - Teams
  - Clubs
  - Leagues
  - Matches
  - Seasons
  - Training sessions
  - Time tables
  - Attendance
  - Injuries
  - Penalties
  - Camps
  - Certificates
  - Regulations
  - Halls
  - User profiles
  - Notifications
- File uploads, documents, QR codes, and printable views
- Modern component system with reusable forms, tables, and dialogs

## Tech Stack

- Next.js 16
- React 18
- TypeScript
- Tailwind CSS 4
- TanStack Query
- TanStack Table
- NextAuth
- i18next / next-intl
- Radix UI
- Framer Motion

## Getting Started

### Prerequisites

- Node.js 20+
- npm, pnpm, yarn, or bun
- A running backend API for this frontend to talk to

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Then open:

```bash
http://localhost:3000
```

## Environment Variables

Create a `.env` file in the project root with the required values:

```env
NODE_ENV=development
NEXTAUTH_SECRET=your-secret
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
NEXT_PUBLIC_APP_NAME=Sports Team Manager

# Optional
NEXT_PUBLIC_GOOGLE_MAP_API_KEY=
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=
SMTP_FROM_EMAIL=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

## Available Scripts

```bash
npm run dev            # Start the dev server with Turbopack
npm run build          # Create a production build
npm run start          # Start the production server
npm run lint           # Run linting
npm run format         # Format the codebase with Prettier
npm run generate-icons # Regenerate icon data
```

## Project Structure

```text
src/
  app/        # Next.js app router, pages, and i18n
  actions/    # Server actions for CRUD and workflows
  modules/    # Feature-based UI modules
  hooks/      # Shared React hooks
  utils/      # Helpers, validators, and utilities
  config/     # App config, routes, constants, and messages
```

## Backend Companion

This frontend expects a companion API backend. Point `NEXT_PUBLIC_BACKEND_URL` to the NestJS server before running the app.

## Notes

- The repository already contains a `.gitignore` for local env files.
- Keep secrets out of GitHub and store them only in local `.env` files or your hosting provider's secret manager.

