# Contributing to OpenSkills Hub

Thank you for your interest in contributing! This guide will help you get started quickly.

---

## Getting Started

### 1. Fork and clone

```bash
git clone https://github.com/your-username/OpenSkills-Hub.git
cd OpenSkills-Hub
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment

```bash
cp .env.local.example .env.local
```

Add your Supabase credentials (see README for details).

### 4. Run the database schema

Paste `supabase/schema.sql` into your Supabase SQL editor and run it.

### 5. Start the dev server

```bash
npm run dev
```

---

## Finding Something to Work On

- Browse [open issues](https://github.com/your-org/OpenSkills-Hub/issues)
- Look for issues labeled `good first issue` or `help wanted`
- Comment on an issue to claim it before starting work

---

## Branch Naming

Use this format:

```
feat/short-description
fix/short-description
docs/short-description
chore/short-description
```

Examples:
- `feat/learner-search`
- `fix/attendance-date-bug`
- `docs/update-readme`

---

## Making a Pull Request

1. Create a branch from `main`
2. Make your changes
3. Run lint and format checks:
   ```bash
   npm run lint
   npm run format
   ```
4. Push your branch and open a PR against `main`
5. Fill in the PR description — what you changed and why

Keep PRs focused. One feature or fix per PR makes review much easier.

---

## Coding Conventions

- **TypeScript** — all new files should be `.ts` or `.tsx`
- **Formatting** — Prettier handles formatting (`npm run format`)
- **Linting** — ESLint (`npm run lint`)
- **Components** — keep them small and focused on one thing
- **Server actions** — live in `lib/actions/`
- **Types** — shared types go in `types/index.ts`
- **Comments** — only add comments when they genuinely help understanding

---

## Contributor Expectations

- Be respectful and constructive in reviews and discussions
- Ask questions if something is unclear — no question is too basic
- Keep changes minimal and focused
- Test your changes locally before submitting

---

## Need Help?

Open a [GitHub Discussion](https://github.com/your-org/OpenSkills-Hub/discussions) or comment on the relevant issue.
