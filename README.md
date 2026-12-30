# Creative portfolio
Run: `npm install`, then `npm run dev` (Node 20+). Build: `npm run build`.

## Deploy
Create a GitHub repo named `creative-portfolio`, push to `main`, then set Settings > Pages > Source to GitHub Actions. If the repo name differs, change `base` in vite.config.ts.

## Replace artwork
Files live in `public/assets/`. The current ones are cropped from the PDF. Overwrite a file with the same name (JPG), or edit `src/data.ts` to change titles or add items.
Suggested long edge: 2000 px. Keep original proportions; merchandise artwork works best square.

## Add videos
Put an MP4 (H.264, under 100 MB) in `public/assets/video-editing/`, e.g. `episode-1.mp4`, and set `video: 'video-editing/episode-1.mp4'` for that item in data.ts. Or set `link` to a hosted video URL.


## Photo
Add `public/assets/illustrations/photo.jpg` (portrait, about 1200x1500) for the About page.

Product templates are now the SVG drawings in `Product` in `src/views.tsx`.
