# Token Registry

Semantic design tokens used across the UI Factory system.

## Authority

This document reflects the authoritative token definitions in `tokens.json`. The JSON file is the source of truth.

## Spacing Tokens

- `--container-px`: Horizontal padding for page containers
- `--section-y-lg`: Vertical spacing between major content sections
- `--block-y-md`: Vertical spacing inside content blocks
- `--block-y-sm`: Small vertical spacing for field-level elements
- `--gutter-md`: Horizontal spacing between grid columns
- `--gutter-sm`: Small horizontal spacing between elements

## Radius Tokens

- `--radius-md`: Medium border radius for cards and panels
- `--radius-lg`: Large border radius for containers and modals

## Shell Tokens

- `--navbar-h`: Height of the top navigation bar
- `--sidebar-w`: Width of the expanded sidebar
- `--sidebar-w-collapsed`: Width of the collapsed sidebar

## Color Tokens

### Surface Tokens
- `--surface-default`: Primary background surface
- `--surface-alt`: Alternate surface for panels and cards

### Text Tokens
- `--text-primary`: Primary text color
- `--text-secondary`: Secondary text color

### Border Tokens
- `--border-default`: Default border color

### Focus Tokens
- `--focus-ring`: Focus indicator color

## Dark Mode Equivalents

All tokens have dark mode equivalents defined via `.dark` class on `html` element.

## Usage

Tokens are defined in `app/globals.css` as CSS variables and used via Tailwind utilities (e.g., `px-[var(--container-px)]`).

## Extension

New tokens must be added to `tokens.json` before use. Raw spacing/radius values are forbidden.
