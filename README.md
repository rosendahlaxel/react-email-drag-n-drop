# React Email Drag & Drop

This project is a lightweight, Unlayer-inspired drag-and-drop email builder powered by React and [dnd-kit](https://dndkit.com/). It includes a block palette, sortable canvas, and inline inspector for editing block properties.

## Features
- Drag blocks from the palette to the canvas and reorder with a grab handle
- Block types: heading, paragraph, button, image, divider, spacer
- Inline inspector for editing text, sizing, alignment, colors, URLs, spacing, and more
- Duplicate blocks and export the current layout as JSON (copied to clipboard)
- Default layout starter to get you designing quickly

## Getting started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev -- --host
   ```
3. Open the printed URL in your browser and begin dragging blocks.

To build for production run:
```bash
npm run build
```
