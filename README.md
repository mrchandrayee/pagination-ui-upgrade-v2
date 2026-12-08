# Pagination UI Upgrade V2

A complete, responsive HTML/CSS/JavaScript recreation of the uploaded 14.87-second video.

## Video-matched screen
- Main heading: PAGINATION UI UPGRADE V2 — HTML | CSS | JS
- Basic Pagination: previous arrow, pages 1–5, next arrow; active page is blue.
- Premium Pagination: rounded soft-shadow controls, purple/blue active page, ellipses, previous/next arrows.
- Premium footer: "Showing 41–50 of 100", entries selector (10/20/50), Go to page input and Go button.
- Dark HTML, CSS and JS source panels.

## Working functionality
- Basic pager: page buttons and previous/next update active page.
- Premium pager: supports 100 items, page navigation, previous/next, active state and dynamic ellipses.
- Initial premium page is 5, showing 41–50 of 100, matching the video.
- Change entries per page to 10, 20 or 50; total page count and range update.
- Go to a page using the numeric input and Go button or Enter key.
- Input is validated against the available page range.

## Run
Open `index.html` directly, or run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Source fidelity
The video-visible markup and styling concepts have been transcribed where legible, including `.premium-card`, `.premium-pagination`, `.premium-pages`, `.premium-page.active`, gradient backgrounds, border, shadows and transition. The visible JS click-handler pattern for `prev` and `next` is included. Remaining implementation is reconstructed to make the controls work end-to-end. This is a front-end pagination demo; it does not fetch records from a server.
