# North Standard Landing Page

Clean, contemporary marketing agency landing page for **North Standard**.

Built with:
- Semantic HTML5
- Clean custom CSS (no framework)
- Vanilla JavaScript (scroll reveal + portfolio modal)

## Project structure

- `index.html` - page markup and all sections
- `styles.css` - theme, layout, responsive breakpoints, animations
- `script.js` - scroll reveal and project modal logic
- `README.md` - project documentation

## Sections included

1. Hero
2. Problem
3. Services
4. Portfolio (6 projects + modal details)
5. Testimonials
6. Philosophy
7. Contact (form + SMS CTA)

## Design system

- Background: deep dark green/charcoal
- Text: bone white
- Accent: forest green
- Type: Inter (with sensible sans-serif fallbacks)
- Layout: modern spacing + responsive grid

## Local preview

Open `index.html` in your browser.

Optional local server:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploy to GitHub Pages

1. Push files to a GitHub repository.
2. Go to **Settings** -> **Pages**.
3. Under **Build and deployment**:
   - Source: `Deploy from a branch`
   - Branch: `main` (or your default branch)
   - Folder: `/ (root)`
4. Save and wait for deployment.

Your page will be served directly from these static files.

## Customization guide

### Brand name and copy
Edit text directly in `index.html`.

### Colors and spacing
Update CSS variables in `styles.css` under `:root`:
- `--bg`
- `--text`
- `--accent`
- spacing variables (`--space-*`)

### Portfolio projects and modal content
Edit the `projects` array in `script.js`.

### SMS button
Update phone/message in `index.html` SMS link:

```html
href="sms:3522339767?body=Hi%20North%20Standard%2C%20I%20want%20to%20talk%20about%20a%20new%20project."
```

### Contact form behavior
The form is currently static (`action="#"`).
To make it functional, connect it to a backend endpoint or service.

## Accessibility and UX notes

- Semantic landmarks (`header`, `main`, `section`, `footer`)
- Keyboard-accessible controls
- Visible focus styles
- `prefers-reduced-motion` support
- Responsive mobile/desktop layouts
