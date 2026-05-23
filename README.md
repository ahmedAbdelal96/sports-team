# Sports Team V2

<p align="center">
  <img src="https://img.shields.io/badge/Monorepo-1f2937?style=for-the-badge&logo=github&logoColor=white" alt="Monorepo" />
  <img src="https://img.shields.io/badge/Frontend-111827?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Frontend" />
  <img src="https://img.shields.io/badge/Backend-0f766e?style=for-the-badge&logo=nestjs&logoColor=white" alt="Backend" />
</p>

<p align="center">
  نظام إدارة فرق رياضية كامل يجمع بين واجهة حديثة بـ Next.js وواجهة خلفية بـ NestJS داخل مستودع واحد.
</p>

## What Is This?

This repository contains both sides of the project:

- `sports-team-manager-ui-main-master` for the frontend dashboard
- `Sports-teams-manager-bk-main-main` for the backend API

The goal is to manage sports clubs, teams, matches, attendance, training, injuries, permissions, and related workflows from one platform.

## Highlights

- Admin dashboard with Arabic and English support
- Role and permission based access control
- Authentication and password flows
- Management for teams, clubs, leagues, seasons, matches, attendance, injuries, camps, halls, penalties, certificates, regulations, and schedules
- QR code, file upload, and document handling
- Analytics and reporting views
- REST API backend with Prisma, NestJS, JWT, and integrations for notifications and email

## Repository Structure

```text
sports-team-v2/
  sports-team-manager-ui-main-master/   # Next.js frontend
  Sports-teams-manager-bk-main-main/    # NestJS backend
```

## Frontend

The frontend is a Next.js dashboard built with TypeScript, Tailwind CSS, TanStack Query, Radix UI, i18n support, and NextAuth.

### Run Frontend

```bash
cd sports-team-manager-ui-main-master
npm install
npm run dev
```

Set the required environment values in `.env` before running:

```env
NODE_ENV=development
NEXTAUTH_SECRET=your-secret
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
NEXT_PUBLIC_APP_NAME=Sports Team Manager
```

## Backend

The backend is a NestJS API with Prisma, PostgreSQL, JWT auth, Firebase notifications, and media/document handling.

### Firebase Credentials

The backend expects a local service account file at `Sports-teams-manager-bk-main-main/firebase-adminsdk.json`.
Use `Sports-teams-manager-bk-main-main/firebase-adminsdk.example.json` as the template and replace it with your own credentials locally. Do not commit the real file.

### Run Backend

```bash
cd Sports-teams-manager-bk-main-main
npm install
npm run dev
```

Backend environment variables typically include:

```env
DATABASE_URL=
NODE_ENV=development
PORT=8000
ACCESS_TOKEN_KEY=
JWT_EXPIRES_IN=
CLIENT_URL=
SERVER_URL=
MAILGUN_DOMAIN=
MAILGUN_API_KEY=
MAILGUN_EMAIL=
PROJECT_ID=
PRIVATE_KEY=
CLIENT_EMAIL=
```

## Notes

- Keep secrets out of GitHub.
- The repo is intended to be a single workspace for both apps.
- If you deploy the frontend separately, point it to the backend with `NEXT_PUBLIC_BACKEND_URL`.
