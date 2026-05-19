# Jovara Pitch Deck

For the Anthropic + AWS Agentic AI Accelerator 2026 application.

## Files

- `index.html` - the 9-slide deck, self-contained
- `styles.css` - brand tokens + slide layout
- `print.css` - `@page A4 landscape` rules for PDF export
- `deck.js` - arrow-key navigation when viewing on screen (print ignores it)

## Open the deck

Open `index.html` in Chrome or Brave. Arrow keys, PageDown / PageUp, Home / End all work.

## Export to PDF (submission format)

The accelerator form needs **PDF, max 10MB**.

1. Open `index.html` in Chrome.
2. `Cmd/Ctrl + P`.
3. Set:
   - **Destination:** Save as PDF
   - **Paper size:** A4
   - **Layout:** Landscape
   - **Margins:** None
   - **Scale:** Default
   - **Options:** check **Background graphics** (critical, otherwise colors drop)
   - **Headers and footers:** off
4. Save as `Jovara_Pitch_Deck.pdf`.

Resulting file is well under 10 MB (vector SVG + text only, no raster assets).

## Slide map (matches the 8 form requirements)

| Slide | Title | Form requirement covered |
|---|---|---|
| 1 | Cover | - |
| 2 | Problem | 1. Problem and solution |
| 3 | Solution and product overview | 1 + 3 |
| 4 | What makes it agentic | 2 |
| 5 | Tech stack + Claude and AWS | 7 |
| 6 | Traction | 4 |
| 7 | Business model | 6 |
| 8 | Team and fundraising | 5 + 8 |
| 9 | Why this program and ask | - |

## Product Demo Link (form field)

Use `https://jovara.in` as the product demo URL.
