# Midhun — Developer Journal (starter)

This is a first, editable website canvas — not the finished portfolio. It is intentionally built with plain HTML, CSS and JavaScript so you can understand and change each piece in VS Code.

## 1. Open it in VS Code

1. Extract the ZIP file.
2. Open VS Code → **File → Open Folder** → choose `developer-journal-starter`.
3. Install the **Live Server** extension (by Ritwick Dey) in VS Code.
4. Right-click `index.html` → **Open with Live Server**.
5. Keep an internet connection while previewing: Google Fonts and the StPageFlip library are loaded from CDNs.

You can also open `index.html` directly in a browser, but Live Server is more convenient while editing.

## 2. Where to edit things

| Want to change… | Edit this file / place |
|---|---|
| Name, intro, section text, links | `index.html` |
| About paragraph | `index.html`, section `id="about"` |
| Book page text | `index.html`, the elements inside `#flipbook` |
| Project cards | `index.html`, section `id="work"` |
| Skill labels | `index.html`, `.skill-list` and the book's toolbox page |
| Colours and fonts | Top of `css/style.css`, inside `:root` |
| Layout, spacing, responsive design | `css/style.css` |
| Leaf motion and visual effects | `css/style.css`, search for `@keyframes leaf-drift` |
| Day-to-night timing | `js/main.js`, function `updateDayNight()` |
| Book dimensions and flip speed | `js/main.js`, the `new St.PageFlip(...)` settings |
| Hero illustration | Replace `assets/images/developer-at-sunset.png` with your own image, keeping the same filename |

### Edit colours

At the top of `css/style.css`, you'll see variables such as:

```css
:root {
  --paper: #f3f0e9;
  --ink: #282923;
  --accent: #a65e43;
}
```

Change the hex values to change the main paper, text and accent colours throughout the site.

### Add a project card

In `index.html`, find `<div class="work-grid">`. Copy one `<article class="work-card"> ... </article>` block, paste it before the closing `</div>`, then change its title, category and paragraph. Later we can give each project its own image and detail page.

### Add a page to the book

Inside `#flipbook`, copy a normal page block:

```html
<div class="page">
  <div class="page-inner">
    <span class="page-eyebrow">06 / NEW PAGE</span>
    <h3>Something<br><em>new.</em></h3>
    <p>Write your content here.</p>
    <span class="page-number">06</span>
  </div>
</div>
```

Add it before the final `.page-back` element. Keep the front cover and back cover marked with `data-density="hard"`. StPageFlip uses these HTML page elements to create the page-turn effect.

## 3. What the folders mean

- `index.html` — the content and structure (what appears on the page).
- `css/style.css` — the presentation (colours, fonts, spacing, responsive layout and visual effects).
- `js/main.js` — the behaviour (scroll-linked day/night transition and flipbook controls).
- `assets/images/` — image files used by the website.

A useful mental model: HTML is the structure, CSS is the appearance, and JavaScript is the interaction.

## 4. What is the backend? Do we need one now?

**This starter is frontend-only.** It does not have a server, database, login system or admin panel. That is intentional: a personal portfolio made from pages and links can be published as a static website.

A backend is the server-side part of an application. It receives requests, runs logic, and can read/write data in a database. A backend becomes useful if you later want things such as:

- a contact form that actually stores or emails messages;
- an admin login where you can add projects without editing HTML;
- a database for posts, project details or a learning log;
- user accounts or other personalised features.

For a first portfolio, don't add a backend just because websites sometimes have one. It adds setup, hosting, security and maintenance. For a contact form later, we can choose a hosted form service or build a small API. If you later want a custom backend, a possible learning stack is **Node.js + Express + a database** (for example PostgreSQL or MongoDB). We should decide only when a real feature needs it.

## 5. Publish it later

Once the site is in your GitHub repository, a simple static version can be deployed with GitHub Pages. A more advanced version can be deployed on a static hosting platform such as Vercel or Netlify. Deployment is separate from the backend: hosting the frontend does not automatically create a database or API.

## 6. What is intentionally unfinished

- The book currently contains starter content; replace it with your final words, photos and project evidence.
- The day/night effect is a scroll-linked colour treatment over the same sunset illustration. It is a first prototype, not a full 3D world.
- The moving leaves are subtle CSS elements, not a full particle or physics simulation.
- The hero artwork is a generated illustration and can be replaced with a style or character you choose.
- Project artwork is made from simple CSS blocks for now. Add actual photographs and screenshots when you have them.

## Library note

The book uses **StPageFlip** (`page-flip` 2.0.7) from jsDelivr. Its browser build exposes `St.PageFlip` and accepts HTML page elements via `loadFromHtml()`. See the [official StPageFlip README](https://github.com/Nodlik/StPageFlip) and [demo](https://nodlik.github.io/StPageFlip/). If the CDN is blocked or offline, the book animation will not initialise; the rest of the website remains plain HTML/CSS.
