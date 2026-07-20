# Quote Generator

A simple, elegant web app that displays random inspirational quotes with the click of a button. Built with vanilla HTML, CSS, and JavaScript.

## Features

- **Random Quote Generation** — Click "Next" to get a random quote from a curated collection.
- **Clean UI** — Centered card layout with a smooth blue gradient background and subtle hover animations.
- **Lightweight** — No frameworks or dependencies. Runs entirely in the browser.

## How It Works

1. A collection of quotes is stored in a JavaScript array inside `script.js`.
2. When you click the **Next** button, a random index is generated using `Math.random()`.
3. The corresponding quote replaces the current one on the page.

## Tech Stack

| Technology | Role |
|-----------|------|
| HTML5 | Page structure |
| CSS3 | Styling & layout (flexbox, gradients, transitions) |
| JavaScript (Vanilla) | DOM manipulation & random quote logic |

## Project Structure

```
quote_generator/
├── index.html      # Main HTML page
├── style.css       # All styling (layout, colors, animations)
├── script.js       # Quote data & random generation logic
└── README.md       # Project documentation
```

## Getting Started

1. **Clone or download** the repository.
2. Open `index.html` in any modern web browser.
3. Click **Next** to cycle through quotes.

No build step, no server, no dependencies required.

## Customization

### Add your own quotes

Open `script.js` and add new entries to the `quotes_storage` array:

```js
const quotes_storage = [
    "Your quote here.",
    "Another great quote.",
    // ...
]
```

### Change the styling

All styles are in `style.css`. You can adjust:

- The background gradient (`.container` block)
- The card colors, padding, and shadow (`.quote` block)
- The button appearance and hover effects (`.quote button` / `:hover`)

## Preview

The app displays a centered white card on a blue gradient background. A large heading shows the current quote, and a styled "Next" button below it fetches a new one — with a smooth scale-down hover effect.

## License

This project is for educational/portfolio purposes. Feel free to use and modify it as you like.
