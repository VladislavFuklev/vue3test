# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install          # install dependencies
npm run dev           # start Vite dev server
npm run build          # vue-tsc -b (type-check) then vite build
npm run preview        # preview the production build
npm run type-check      # vue-tsc -b --noEmit, no bundling
npm run lint          # eslint . --ext .ts,.vue
npm run lint:fix        # eslint --fix
npm run format         # prettier --write "src/**/*.{ts,vue,css}"
```

There is no test suite in this repo yet (no test runner configured). Before considering
any change done, run `npm run type-check` and `npm run lint`, and prefer building
(`npm run build`) since `vue-tsc` type errors do not always surface identically in the
dev server.

## Architecture

This is a client-only (no backend) non-destructive image editor: Vue 3 + TypeScript
(strict) + Vite + Pinia + Vuetify 3, structured with Feature-Sliced Design.

### Layers and import direction

```
app > pages > widgets > features > entities > shared
```

A layer may only import from itself or layers below it (e.g. a `feature` may import
`entities` and `shared`, but never another `feature` or a `widget`). Each slice
(a feature, entity, widget, page) exposes its public surface through `index.ts` —
import from that barrel (`@features/crop-image`), not from a slice's internal
`ui/`/`model/`/`lib/` files directly. There is no automated boundary linter for this;
it's enforced by convention, so preserve it by hand when adding code.

Path aliases (`vite.config.ts` and `tsconfig.app.json`, keep both in sync when adding
new ones): `@` → `src`, `@app`, `@pages`, `@widgets`, `@features`, `@entities`,
`@shared`.

Slice layout convention: `model/` (store, composables holding state/business logic),
`ui/` (presentational `.vue` components), `lib/` (pure helper functions), `index.ts`
(public API barrel). Not every slice needs all three folders — use what's needed.

### The non-destructive editing pipeline

This is the core architectural idea and spans several files under
`src/entities/image/`:

- The Pinia store (`model/image.store.ts`) holds only the **original image
  reference** (`original: { src, width, height }`, a data URL — never mutated after
  upload) plus the **applied operations** (`crop: CropData | null`,
  `filters: FilterSettings`). It never stores derived/rendered pixel data.
- `lib/renderImageToCanvas.ts` is the single pure function that turns
  "original HTMLImageElement + operations" into pixels on a `<canvas>`. It resolves
  the crop rect (`lib/resolveSourceRect.ts`), builds a CSS `filter` string from the
  filter values (`lib/createCanvasFilterString.ts`), and draws — that's the entire
  pipeline.
- Both the live preview (`widgets/editor/ui/ImagePreviewCanvas.vue`, via
  `lib/useImagePreview.ts`) and the full-resolution export
  (`features/export-image/lib/exportImageAsPng.ts`) call this same function, so the
  exported file is guaranteed to match what's on screen.
- `lib/useOriginalImageElement.ts` decodes the store's `original.src` into an actual
  `HTMLImageElement` (cached in a `shallowRef`, re-decoded only when the source
  changes) since `renderImageToCanvas` needs a real image element to draw from.

Any new edit operation (e.g. rotation) should follow this same shape: add a field to
`ImageOperations`/`FilterSettings` in `model/types.ts`, a store action to set it, and
fold it into `renderImageToCanvas` — do not add a second code path that bypasses this
pipeline (preview and export would drift apart).

### Cropping

`features/crop-image/lib/useCropper.ts` wraps the imperative cropperjs instance
lifecycle. It re-reads the current crop from the store (via a getter function, not a
captured value) every time the crop box is (re)created, so reopening the tool after an
earlier "Apply Crop" resumes that selection instead of a stale one. `CropData` is
always in the *original* image's pixel coordinate space, never the displayed/scaled
size — that's what makes it replayable against the untouched original.

### State/derived-state split

Filter/crop values live in the store as plain state. Everything else (`hasImage`,
`hasEdits`, the combined `operations` object) is a `computed` on the store — never
duplicate store state into a component's own `ref`.

### Engineering conventions

This repo's expected engineering conventions (FSD boundaries, strict TypeScript, Vue
composition patterns, commit style, etc.) are captured as skills under
`.claude/skills/*.md` — read those before making structural changes.
