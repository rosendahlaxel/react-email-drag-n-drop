# React Email Drag-and-Drop Builder

A frontend-only React + TypeScript tool for building marketing emails with drag-and-drop blocks. The canvas renders using [react-email](https://github.com/resend/react-email) primitives so the preview matches the exported markup.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173 to try the editor.

## Features

- Drag blocks (text, image, button/CTA, divider, header, footer) and section layouts onto the canvas
- Edit block content and spacing from the properties panel
- Prebuilt templates (simple newsletter, two-column promo)
- Canvas renders via react-email components; export the current layout to HTML using `Export Email HTML`
- Structured JSON layout model with sections → columns → blocks for future automation/agents

## Project structure

- `src/editor/model` – layout schema, helpers, and default templates
- `src/editor/components` – sidebar, canvas, and properties panel
- `src/editor/render` – react-email rendering helpers
- `src/editor/EmailEditor.tsx` – editor container and state management

## Exporting

Use the **Export Email HTML** button in the toolbar. The HTML string is rendered via `@react-email/render` and logged to the console (ready to swap for download or API calls later).
