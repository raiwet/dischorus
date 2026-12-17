# dischorus

A small, fast blog built with [Hugo](https://gohugo.io) and hosted free on GitHub Pages.
No database, no plugins, no theme to update. Posts are Markdown files.

---

## One-time setup (about 5 minutes)

1. **Create a repository** on GitHub named `dischorus` (public).
2. **Upload these files** to it, keeping the folder structure.
   On github.com: *Add file → Upload files*, then drag in the whole folder contents.
   (Make sure the hidden `.github` folder comes along — on a Mac press `Cmd+Shift+.` in Finder to see it.)
3. **Turn on Pages:** *Settings → Pages → Source:* choose **GitHub Actions**. (No save button; it applies immediately.)
4. Open the **Actions** tab. A "Deploy to GitHub Pages" run will start. When it turns green, your site is live at:
   `https://YOUR-USERNAME.github.io/dischorus/`

Then edit `hugo.toml` to set your name and description.

---

## Writing a new post

### Option A — straight from the browser (no software needed)

1. In your repo, open `content/posts/`.
2. Click **Add file → Create new file**.
3. Name it like `my-new-post.md` (the name becomes the URL: `/posts/my-new-post/`).
4. Paste this at the top, then write below it:

```markdown
---
title: "My new post"
date: 2026-12-12T10:00:00
description: "One sentence shown on the home page and in link previews."
tags: ["music", "notes"]
---

Your writing starts here.
```

5. Click **Commit changes**. The site updates in about a minute.

> ⚠️ The `date` must be now or in the past. A post with a future date is treated as scheduled and won't appear yet.

This works from the GitHub mobile app or the phone browser too.

### Option B — on your computer

```bash
hugo new content posts/my-new-post.md   # creates the file with the header filled in
hugo server -D                          # live preview at http://localhost:1313
```

New files made this way start as `draft: true`. Change it to `false` (or delete the line) when it's ready, then push.

### Posts with images

Make a folder instead of a single file, and put the images inside it:

```
content/posts/my-trip/
├── index.md
└── harbour.jpg
```

In `index.md`: `![Boats in the harbour](harbour.jpg)`

### Reviews (album or movie art and a star rating)

Make the review a folder (like above) with the cover image inside, then add
these lines to its header:

```
content/posts/prairie-static/
├── index.md
└── cover.jpg
```

```markdown
cover: "cover.jpg"
coverAlt: "Cover art for Prairie Static"
rating: 3.5
```

The art appears under the date line, with the stars below it. Ratings are
out of 5 in steps of half a star. Square album covers and tall movie posters
both work; big images are shrunk automatically. You can use `rating` without
`cover`, or the other way round. See the sample post "The Long Exposures –
Prairie Static" (`content/posts/sample-album-review/`).

---

## How it's organized

```
hugo.toml                  ← site name, description, menu, author
content/
  posts/                   ← one .md file (or folder) per post
  about.md                 ← the About page
layouts/                   ← the HTML templates (shared by every page)
  baseof.html              ← the frame every page sits in (header + footer)
  home.html                ← home page: newest posts, 10 per page
  section.html             ← Archive: every post grouped by year
  page.html                ← a single post or page
  taxonomy.html / term.html← tag index and per-tag lists
  _partials/               ← small pieces reused everywhere
assets/css/main.css        ← the ONE stylesheet for the whole site
assets/js/share.js         ← the Share button at the end of each post
static/                    ← files copied as-is (favicon, etc.)
.github/workflows/         ← builds and publishes automatically
```

**Why the design stays consistent:** every page is built from the same `baseof.html`
frame and the same `main.css`. Change a colour or font once in `main.css`
(the variables at the top) and it changes everywhere.

**Light & dark mode** follow the reader's device settings automatically.

---

## Common changes

| I want to… | Edit |
|---|---|
| Change the blog name or tagline | `hugo.toml` → `title`, `description` |
| Add a menu link | `hugo.toml` → copy a `[[menus.main]]` block |
| Change or remove the footer link on your name | `hugo.toml` → `authorURL` |
| Add a page (e.g. "Now") | create `content/now.md`, add it to the menu |
| Change colours or fonts | top of `assets/css/main.css` |
| Unpublish a post temporarily | add `draft: true` to its header |
| Make a post wider (long essays) | add `wide: true` to its header |
| Add cover art / a star rating | `cover:` and `rating:` in its header (see Reviews above) |
| Schedule a post | give it a future `date` and uncomment `schedule` in the workflow |
| Use my own domain | *Settings → Pages → Custom domain*, then update `baseURL` in `hugo.toml` |

## Built-in extras

- RSS feed at `/index.xml`
- `sitemap.xml` and `robots.txt` for search engines
- Link previews (Open Graph) for social apps
- Reading time and tags on every post

## Long-term maintenance

There's almost none. The Hugo version is pinned in `.github/workflows/deploy.yaml`,
so nothing changes unless you change it. If you ever want to upgrade, bump
`HUGO_VERSION` there; if the build fails, change it back.
