# Contributing to Prime CV

Thanks for your interest. Anyone can contribute — bug fixes, new templates,
new roles, accessibility improvements and documentation are all welcome.

## Setup

Requires Node.js 20 or newer and [pnpm](https://pnpm.io).

```bash
git clone https://github.com/Aayush0966/PRIME-CV.git
cd PRIME-CV
pnpm install
cp .env.example .env.local
pnpm dev
```

The editor, templates and PDF export work with almost no configuration.
A database and the other variables in `.env.example` are only needed for
accounts, cloud sync, AI drafting and email. Never commit a real `.env` file
or any secret.

## Before opening a pull request

Run the same checks CI runs:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Ground rules

- Keep the guest-first flow working: building and exporting a CV must not
  require an account.
- Templates must stay real, selectable text in a logical order so applicant
  tracking systems can read them.
- Do not invent facts in AI features. Skills may be reordered, never made up,
  and new figures must be flagged for the user.
- Keep changes focused. One fix or feature per pull request, with a clear
  description of what changed and why.
