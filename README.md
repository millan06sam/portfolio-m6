# Portfolio: Samuel Millan Benedi

M6 · Final Boss: Next.js (WebI, U-tad)

My M5 portfolio rebuilt with **Next.js 16** (App Router), **TypeScript** and **Tailwind CSS v4**. It keeps the blueprint design and adds a page for each project, server rendering, and its own small API, which the contact form uses.

## How to run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # runs the production build
npm run lint
```

## Pages and API

| Route | What it does |
|---|---|
| `/` | Hero, skills and contact form |
| `/projects` | Project list with a filter |
| `/projects/[slug]` | One page per project; an unknown slug returns a 404 |
| `GET /api/projects` | All projects as JSON |
| `GET /api/projects/[slug]` | One project (200), or an error (404) |
| `POST /api/contact` | Validates and saves a message: 201 if saved, 400 if the data is not valid |

## Structure

```
src/
  app/
    layout.tsx              Root layout: navbar, footer, theme
    page.tsx                Home
    not-found.tsx           Any URL that does not exist
    globals.css             Design system (@theme tokens from M5)
    projects/
      layout.tsx            Nested layout: breadcrumb
      error.tsx             Shown if a projects page fails
      (list)/               Route group: does not change the URL
        page.tsx            /projects
        loading.tsx         Skeleton for the list only
      [slug]/
        page.tsx            /projects/[slug]
        not-found.tsx       Unknown project
    api/                    Route Handlers
  components/               Page sections and interactive parts
  lib/
    projects.ts             Project data and the functions that read it
    contact.ts              Zod schema and message storage
    skills.ts               Skills data
```

## How it meets the objectives

- **App Router:** a root layout, a nested layout for the projects section, and a dynamic `[slug]` route. `generateStaticParams` builds every project page in advance.
- **Server and client:** everything is a Server Component except four files that need the browser: `ThemeToggle`, `ProjectFilter`, `ContactForm` and `error.tsx`.
- **Route Handlers:** the contact form sends its data to `/api/contact` with `fetch` and shows the errors the API returns.
- **Data and errors:** pages `await` their data on the server. `notFound()`, `error.tsx` and `loading.tsx` cover missing projects, failures and slow loading.
- **Previous missions:** `fetch` and async/await (M2), React components and state (M3), forms and Zod (M4), and the Tailwind design system (M5).

## Limitations

- Project data lives in a file, not in a database or an external API.
- Contact messages are kept in the server's memory, so they are lost when it restarts.
- A lot of the projects are just examples or placeholders that dont actually have in depth descriptions, images/videos, or any extra interaction features.

## AI usage

**Tool:** Claude Code (Claude Opus), used as a coding agent.
Claude explained a lot of theory and examples step by step and tested each step on a separate copy of the project (which was pretty cool). We also went back and forth a lot trying to understand the structure of the assignment and the client server components.


**Prompt that mattered:**

1. > "Give a short simple answer, and then a longer more detailed version, and finally follow with an example, step by step."

   I asked for every technical explanation in this format so I could understand the code and theory better.


**What went wrong and how it was caught:**

The AI didnt really get anything wrong, atleast not any "errors". With the level AI is at, an error is most likely a lack of communication or a misunderstanding from the human to the AI, not an actual intelligence slipup by the AI itself-- atleast in my experience I havent gotten that so far. These projects also arent really complex and large enough for it to be challenging for an AI like claude opus.


## Autopsy

**The pages read the data directly instead of calling my own API.**
The pages and the API both use the functions in `lib/projects.ts`. I decided not to go with `/api/projects` from the pages with `fetch` the server would be making a network request to itself, and during `npm run build` that server is not running yet. The issue is that is only the contact form uses my API from inside the app.
