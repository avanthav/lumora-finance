# Lumora Finance

A portfolio demo site for a fictional Sri Lankan finance company. Demo project. Not a real financial institution.

Built with Next.js (App Router), TypeScript in strict mode and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Script              | Purpose                           |
| ------------------- | --------------------------------- |
| `npm run dev`       | Start the development server      |
| `npm run build`     | Create a production build         |
| `npm start`         | Serve the production build        |
| `npm run lint`      | Run ESLint                        |
| `npm run typecheck` | Generate route types and run `tsc` |

## Structure

- `src/app`: layout, page, metadata, icon and theme tokens (`globals.css`)
- `src/components/layout`: header, mobile menu, footer and the chat widget's fixed position
- `src/components/chat`: chat widget
- `src/components/sections`: page sections
- `src/components/ui`: reusable building blocks
- `src/data`: all copy and content
- `src/hooks`: client hooks, including the chat state
- `src/types`: types for the data files
- `src/lib`: helpers, and the server-side Gemini code in `src/lib/ai`

## Conventions

- Edit copy in `src/data`, not in components.
- Use only the colour, font, radius and shadow tokens in `src/app/globals.css`. Tailwind's default colours, radii and shadows are switched off.
- Components are Server Components unless they need interactivity.

## Chat API

Copy `.env.example` to `.env.local` and set `GEMINI_API_KEY`. `GEMINI_MODEL` is optional.

`POST /api/chat` takes `{ message, history? }` and returns a `ChatResponse` (see `src/types/chat.ts`). The limits are in `src/lib/ai/config.ts`. The key is only read in `src/lib/ai/client.ts`, which cannot be imported by client components.
