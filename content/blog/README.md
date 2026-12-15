# How to add a blog post

Every `.md` file in this folder becomes a page at `mypurehabitat.com/blog/<file-name>`.
You don't need to touch any code.

## 1. Create a file

Copy `_template.md` and rename it. The file name becomes the URL, so:

- use lowercase letters, numbers and hyphens only
- no spaces — `clean-air-for-gyms.md`, not `Clean Air For Gyms.md`

## 2. Fill in the header

The block between the `---` lines at the top is required:

```yaml
---
title: "Your post title"
description: "One or two sentences. Shown on the blog list and in Google results."
date: 2026-12-15          # YYYY-MM-DD — newest posts show first
author: Your Name         # optional, defaults to "PureHabitat"
cover: /img/blog/my-image.jpg   # optional, used when the link is shared
draft: true               # optional — set to true to hide the post
---
```

Wrap the title and description in quotes if they contain a colon (`:`).

## 3. Write the post in Markdown

```markdown
## A section heading

A normal paragraph. **Bold**, *italic*, and [a link](https://example.com).

- a bullet
- another bullet

> A quote

![Image description](/img/blog/my-image.jpg)
```

Don't use a single `#` heading — the title from the header is already the page heading.
Start sections with `##`.

## 4. Images

Put images in `public/img/blog/` and reference them as `/img/blog/file-name.jpg`.
Keep them under ~500 KB.

## 5. Check and publish

```bash
npm run dev            # preview at http://localhost:3000/blog
npm run build          # must succeed before you push
git checkout -b blog/your-post-name
git add content/blog public/img/blog
git commit -m "Blog: your post title"
git push -u origin blog/your-post-name
```

Then open a pull request. If the build fails, the error will name the file and the missing field.

## House rules for copy

- Never call our referrers "partners" — they are **referrers** or **members** of the Referral Network.
- Don't invent product numbers or claims about YOGa Clean Air. If you quote a figure, it must come
  from the official brochure or `src/lib/content.ts`.
