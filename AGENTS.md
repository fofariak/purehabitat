<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

# Project rules

- All site copy lives in `src/lib/content.ts` — read the header comment there first.
- Never use the word "partner" for referrers; they are "referrers" / "members" of the Referral Network.
- Don't invent product claims or figures for YOGa Clean Air; use only what's in `content.ts` / the brochure.

# Blog

- Posts are Markdown files in `content/blog/<slug>.md`; authoring guide in `content/blog/README.md`.
- Front matter: `title`, `description`, `date` (required); `author`, `cover`, `draft` (optional).
- Files starting with `_` and `README.md` are ignored. Images go in `public/img/blog/`.
- Rendering: `src/lib/blog.ts` (gray-matter + marked) → `src/app/blog/` routes, statically generated.
- Post body styles are the `.blog-prose` class in `src/app/globals.css`.
