# Khushi Bhavsar — Creative Studio
This is the complete standalone HTML/CSS/JavaScript prototype based on the approved creative-studio homepage. It has local assets, no npm dependencies, and no server requirement. It is a **separate prototype**, not a replacement of your existing React/Vite repository.

## Preview
- Unzip the folder and double-click `index.html`.
- The separate `creative-studio-complete.html` is the same website with all assets embedded for easier offline preview.
- The source files are `index.html`, `styles.css`, `app.js`, and `assets/`.

## What is interactive
The seven studio objects open previews with links to the corresponding internal pages. Use the navigation or room-to-room links to move around.
- Magazine: spreads, buttons, swipe, individual artwork viewer, gallery view.
- Social: phone preview, post selection, swipe and larger view.
- Screening: preview selection and still image viewer; playable files/links can be configured.
- Illustration board: desktop pointer dragging, keyboard arrow movement, reset, gallery mode, artwork lightbox. Small screens use an accessible tile layout.
- Merchandise: independently editable A/B comparisons, product, color, artwork, print-size slider, PNG download. These are illustrated Canvas mockups, not photographs.
- Exhibition: horizontal scrolling, arrows, artwork lightbox.
- Branding: individual logo and cover previews with descriptive context.
- About: collage, links and editable profile copy.

## Replace artwork and add videos
The existing 28 photos/illustrations were obtained from your published creative portfolio repository. Replace JPGs in the same relative paths inside `assets/`. Update titles and metadata in the content section near the top of `app.js`. The supplied titles for digital illustrations are descriptive working titles.

To enable video playback: place a compatible video file under `assets/video-editing/` and set the corresponding item's `video` field to its relative asset path. For a public hosted video URL, set the item's `link` field instead. The page never displays a fake Play button for a still.
Add your preferred headshot to the About collage when ready. The current collage intentionally uses your artwork rather than a placeholder portrait.

## Deploy later
The source folder is static hosting compatible. Hash routes work on a GitHub Pages project subpath, and paths to local images are relative. Do not overwrite the existing React project until you approve the redesign and decide whether to publish this static version separately or port it into React. The current live project was not modified.

## Validation
- JavaScript syntax verified with Node.
- All 28 JPEGs decoded and references checked.
- All three Canvas product templates rendered with a native Canvas implementation.
- A rendered desktop/mobile browser walkthrough was not available in the build environment. Please review the preview in your browser before publishing, especially touch gestures and keyboard interactions.
