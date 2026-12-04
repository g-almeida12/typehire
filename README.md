# TypeHire

Recruiting platform connecting technology professionals and companies. Candidates can find jobs and track applications, while companies can post opportunities and manage their hiring processes.

## Features

- Sign-up and authentication, including Google sign-in and email verification.
- Candidate profiles with skills, resumes, and professional links.
- Company and member registration and management.
- Job posting and search with filters for work arrangement, seniority, type, and skills.
- Applications with status tracking and company feedback.
- Profile, privacy, and terms of use pages.

## Tech Stack

- [Next.js](https://nextjs.org/) 16 and React 19
- TypeScript and Tailwind CSS 4
- PostgreSQL and Prisma 7
- Better Auth
- Nodemailer and React Email

## Prerequisites

- Node.js 20.9 or later
- pnpm 11
- A PostgreSQL instance
- Google OAuth credentials and an email account configured for sending mail through Nodemailer

## Local Setup

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Create your environment file from the example:

   ```bash
   cp .env.example .env
   ```

3. Set the variables in `.env`:

   | Variable | Description |
   | --- | --- |
   | `NEXT_PUBLIC_BASE_URL` | Application base URL, for example `http://localhost:3000`. |
   | `NODE_ENV` | Runtime environment; typically `development` for local development. |
   | `DATABASE_URL` | PostgreSQL connection URL. |
   | `BETTER_AUTH_URL` | Base URL used by Better Auth, typically `http://localhost:3000`. |
   | `BETTER_AUTH_SECRET` | Random secret used by Better Auth. |
   | `GOOGLE_CLIENT_ID` | Google OAuth client ID. |
   | `GOOGLE_CLIENT_SECRET` | Google OAuth client secret. |
   | `NODEMAILER_EMAIL` | Email address used to send messages. |
   | `NODEMAILER_APP_PASSWORD` | App password or corresponding SMTP credential. |

4. Apply the database migrations:

   ```bash
   pnpm exec prisma migrate dev
   ```

5. Start the development server:

   ```bash
   pnpm dev
   ```

   The application will be available at [http://localhost:3000](http://localhost:3000).

## Available Commands

| Command | Description |
| --- | --- |
| `pnpm dev` | Starts the development server. |
| `pnpm build` | Creates a production build. |
| `pnpm start` | Starts the application in production mode after building. |
| `pnpm email` | Opens the email template development environment. |

## Project Structure

```text
src/
├── app/                 # Application pages and routes
├── components/          # UI components
├── database/            # Prisma client and database schema
├── lib/                 # Authentication, data, actions, and email
├── contexts/            # React contexts
└── utils/               # Utilities, validation, and environment configuration
```
