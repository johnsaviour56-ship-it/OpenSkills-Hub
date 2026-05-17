# OpenSkills Hub

An open-source platform for managing digital skills programs, community learning initiatives, and workforce training centers.

Built for NGOs, community organizations, and training centers that need a simple, free tool to manage learners, courses, attendance, and certificates.

> **This is an OSS-first project.** Contributions are welcome and encouraged — especially from first-time contributors.

---

## Screenshots

> _Screenshots coming soon. Want to help? See [CONTRIBUTING.md](./CONTRIBUTING.md)._

---

## Features

- **Authentication** — Email/password login with role-based access (Admin, Trainer, Learner)
- **Dashboard** — Overview of learners, courses, and attendance rate
- **Learner Management** — Add, edit, and archive learners with profile details
- **Course Management** — Create courses, assign trainers, set dates and duration
- **Attendance Tracking** — Mark daily attendance per course, view history
- **Certificate Generator** — Download PDF completion certificates

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| [Next.js](https://nextjs.org) | Full-stack React framework (App Router) |
| [TypeScript](https://typescriptlang.org) | Type safety |
| [TailwindCSS](https://tailwindcss.com) | Styling |
| [Supabase](https://supabase.com) | Database, auth, and API |
| [jsPDF](https://github.com/parallax/jsPDF) | PDF certificate generation |

---

## Local Setup

### Prerequisites

- Node.js 18+
- A free [Supabase](https://supabase.com) account

### Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/johsaviour56-ship-it/OpenSkills-Hub.git
   cd OpenSkills-Hub
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.local.example .env.local
   ```

   Fill in your Supabase project URL and anon key from your [Supabase dashboard](https://app.supabase.com).

4. **Set up the database**

   Open your Supabase project → SQL Editor → paste and run the contents of [`supabase/schema.sql`](./supabase/schema.sql).

5. **Start the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
app/              # Next.js App Router pages
  (dashboard)/    # Protected dashboard pages
  auth/           # Login page
components/       # Reusable UI components
  auth/           # Auth-related components
  attendance/     # Attendance components
  certificates/   # Certificate generator
  courses/        # Course form components
  layout/         # Sidebar, navigation
  learners/       # Learner form components
  ui/             # Generic UI components
lib/
  actions/        # Server actions (auth, learners, courses, attendance)
supabase/         # Supabase client utilities
types/            # Shared TypeScript types
docs/             # Additional documentation
```

---

## Contributing

We welcome contributions of all sizes! See [CONTRIBUTING.md](./CONTRIBUTING.md) for how to get started.

**Good first issues include:**
- Adding form validation feedback
- Improving mobile responsiveness
- Adding an attendance history view
- Adding a learner search/filter
- Writing tests
- Improving accessibility

---

## Roadmap

See [ROADMAP.md](./ROADMAP.md) for planned features and future improvements.

---

## License

MIT — free to use, modify, and distribute.
