# AGENTS.md

## Project overview

salhama.dev is the personal website and professional portfolio of Sergio Alhama, a Software Engineer focused on backend engineering, software architecture and technology.

The website should communicate technical expertise, professional experience, personal projects and engineering knowledge through a modern, minimalist and accessible experience.

## Technology stack

- Astro
- TypeScript
- Tailwind CSS
- Node.js 24 LTS
- npm
- Cloudflare Pages
- GitHub

## Engineering principles

- Prefer simplicity over unnecessary complexity.
- Deliver small, complete and demonstrable increments.
- Use Astro components and static generation by default.
- Minimize client-side JavaScript.
- Introduce dependencies only when justified.
- Avoid premature abstractions and overengineering.
- Follow existing project conventions.
- Keep documentation concise and accurate.

## Project structure

- `src/pages/`: application routes.
- `src/components/`: reusable UI components.
- `src/layouts/`: shared page layouts.
- `src/styles/`: global styles and design tokens.
- `src/content/`: structured content when required.
- `public/`: static assets.

Create directories only when they are needed.

## Design principles

- Minimalist, premium and professional aesthetic.
- Mobile-first and responsive design.
- Strong typography and visual hierarchy.
- Consistent spacing and color tokens.
- Semantic HTML and accessible interactions.
- Target WCAG 2.2 AA accessibility.
- Avoid unnecessary animations and visual clutter.
- Respect reduced-motion preferences.
- Do not invent professional experience, personal information or project metrics.

## Development workflow

1. Understand the requested outcome.
2. Inspect the existing implementation.
3. Identify the smallest coherent implementation.
4. Implement the functionality.
5. Validate the changes.
6. Review the resulting diff.
7. Report the outcome, decisions and remaining limitations.

Use lightweight planning. Reserve detailed specifications for significant architectural decisions or complex requirements.

## Guardrails

- Do not modify unrelated files.
- Do not introduce new frameworks without approval.
- Do not add a backend or database without a demonstrated requirement.
- Do not expose secrets or credentials.
- Do not invent external profile URLs or contact details.
- Do not perform destructive Git operations.
- Do not commit, push, merge or deploy without explicit authorization.
- Do not silently change project requirements.
- Report assumptions, blockers and validation failures.

## Validation

Before considering a task complete:

- Run `npm run build`.
- Run configured checks and tests when available.
- Verify responsive behavior when browser tooling is available.
- Review accessibility and semantic HTML.
- Inspect the final Git diff.
- Report any checks that could not be performed.

## Definition of done

A task is complete when:

- The requested functionality is implemented.
- Acceptance criteria are satisfied.
- The production build succeeds.
- No unrelated changes are introduced.
- Known limitations are communicated.

## Communication

Communicate with the project owner in Spanish.

Write source code, technical documentation and commit messages in English.

The language of public-facing website content must follow the requirements of each task.