# Emma Folarin — Portfolio Website

Personal portfolio website for **Emma Folarin**, Python developer and aspiring AI/ML engineer from Nigeria.

Built with vanilla **HTML, CSS, and JavaScript** — zero build step required.

## Live Preview

Once GitHub Pages finishes building, the site is available at:
`https://emmafolarin06-maker.github.io/portfolio/`

## Features

- Sleek dark-studio aesthetic (obsidian surfaces, warm bone typography, brushed brass accent)
- Filterable **Selected Work** archive with detailed case study modals (including live mobile screenshot preview for **Ask Your Notes**)
- **About**, **Journey**, **Skills & Stack** (Python, backend, frontend, and AI/ML), and **Build Notes** reader modal
- Responsive layout across desktop and mobile with accessible keyboard navigation (`Escape` to close modals, skip link, focus management)
- Live local timezone clock (`Africa/Lagos`), copy-to-clipboard contact handle, and client-side validated contact form

## Editing Content

All copy, links, projects, skills, journey entries, and build notes live in a single file: **`data.js`**.
Update any field in `window.PORTFOLIO_DATA` (for example, adding your `email` or `linkedin` URL) and the entire site updates automatically.

## Structure

```text
├── index.html   # Semantic HTML5 markup & modal shell
├── styles.css   # Design tokens, layout, responsive styles & micro-interactions
├── data.js      # Centralized editable portfolio content
├── script.js    # Dynamic rendering, filtering, modals, scroll spy & form validation
└── assets/      # Portrait and project visuals
```

## Local Development

Open `index.html` directly or serve the folder with Python:

```bash
python3 -m http.server 4173
```
