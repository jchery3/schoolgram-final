# Hallway 📸

A school photo-sharing app, like Instagram, built from scratch in one week with only **HTML, CSS, and JavaScript**. No frameworks, no libraries.

## Features

- Scrolling feed of school posts with photos, captions, and like counts
- Story bubbles for clubs and teams
- Like button with a "pop" animation
- Double-click a photo to like it (big heart animation)
- New post form with a photo picker and a live preview
- Posts and likes are saved in the browser, so they stay after a refresh

## How to run it

1. Open this repo in GitHub Codespaces.
2. Open `index.html`, right-click inside it, and choose **Show Preview** (Live Preview extension).

## Files

| File | What it does |
| --- | --- |
| `index.html` | The structure: header, stories, feed, new post form, bottom nav |
| `style.css` | The look: colors, layout (flexbox), cards, animations |
| `script.js` | The behavior: post data, drawing the feed, likes, new posts, saving |
| `images/` | Photos used by the posts and the new post dropdown |

## How the code works

**`script.js` follows one pattern: change the data first, then update the screen.**

1. **Data:** each post is an object (`username`, `image`, `caption`, `likes`, `liked`, ...). All posts live in the `posts` array.
2. **Render:** `createPostHTML(post)` turns one object into HTML with a template literal. `renderFeed()` loops through the array and draws every post into `<main id="feed">`.
3. **Likes:** one click listener on the whole feed catches any like button (event delegation). `toggleLike()` updates the post object, then updates that post on screen.
4. **New posts:** the form's submit handler builds a new post object, adds it to the front of the array with `unshift()`, saves, and re-renders.
5. **Saving:** `savePosts()` stores the array in `localStorage` as text (`JSON.stringify`). `loadPosts()` reads it back (`JSON.parse`) when the app starts, or uses `starterPosts` if nothing is saved yet.

## Make it yours

- **School colors:** change `--school` and `--school-2` at the top of `style.css`.
- **Your username:** change `MY_USERNAME` near the top of `script.js`.
- **Starter posts:** edit or add objects in `starterPosts` in `script.js`.
- **Photos:** add an image to `images/` and a matching `<option>` in the form in `index.html`.

## Troubleshooting

- **Changed `starterPosts` but nothing changed?** The app is loading your saved posts. Open the console, run `localStorage.clear()`, and refresh.
- **Something stopped working?** Open the console (F12, or Ctrl + Shift + J on a Chromebook) and read the red error. It tells you the file and line number.

## What we learned

| Day | Topic |
| --- | --- |
| 1 | HTML structure and nesting |
| 2 | CSS variables, flexbox, positioning |
| 3 | First JavaScript: selecting elements, click events, `classList` |
| 4 | Arrays of objects, template literals, rendering from data |
| 5 | Forms, `localStorage`, JSON |
