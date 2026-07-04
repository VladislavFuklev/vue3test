# Non-Destructive Image Editor

A production-style, client-only image editor built with Vue 3, TypeScript (strict),
Vite, Pinia and Vuetify 3. Upload an image, crop it, adjust brightness / contrast /
saturation, apply a grayscale filter, preview every change live, and export either the
edited image or the list of edits as JSON — all without ever touching the file you
uploaded.

## Project overview

The editor is intentionally scoped to a single page: an upload control, a live preview
canvas, a crop tool, adjustment sliders, and export actions. What makes it more than a
toy demo is *how* the edits are modeled and applied — see
[Non-destructive editing](#non-destructive-editing) below, which is the core design
constraint the whole codebase is built around.

## Architecture

The codebase follows **Feature-Sliced Design (FSD)**:

```
src/
├── app/        — app bootstrap: Vue/Pinia/Vuetify wiring, root component
├── pages/       — route-level composition (a single editor page here)
├── widgets/      — self-contained UI blocks that compose several features
├── features/     — one user-facing capability each (upload, crop, adjust, export, ...)
├── entities/     — core domain model (the "image" concept: state, types, render pipeline)
└── shared/      — framework-agnostic, generic building blocks (no app-specific logic)
```

Each layer may only import from itself or the layers below it:

```
app → pages → widgets → features → entities → shared
```

A `feature` can use `entities` and `shared`, but never another `feature` or a
`widget` — that would create a hidden dependency between two capabilities that are
supposed to be independent. Every slice (a feature, an entity, a widget, a page)
exposes its public surface through a single `index.ts` barrel; other layers import
from that barrel, never by reaching into a slice's internal `ui/`, `model/` or `lib/`
folders.

### Why Feature-Sliced Design

For an editor like this, the natural failure mode is letting "the crop tool" and "the
filter sliders" and "the export button" all quietly depend on each other's internals
until no single piece can be changed or tested in isolation. FSD prevents that by
making dependencies point one way only (down the stack) and by making each feature
own its own composables/UI instead of reaching into a sibling feature. It also makes
the codebase predictable to extend: adding a new tool (say, rotation) means adding one
new `features/rotate-image` slice that depends on `entities/image`, without touching
any other feature.

### Project structure

```
src/
├── app/
│  ├── App.vue           — root component (app bar + page)
│  └── providers/         — Pinia and Vuetify setup, isolated from the rest of the app
├── pages/editor/          — composes the editor widget into a page
├── widgets/editor/         — toolbar + live preview stage + sidebar layout
│  └── ui/ImagePreviewCanvas.vue — wires entities/image's render pipeline to a <canvas>
├── entities/image/         — the domain model (see "Operation model" below)
│  ├── model/            — types, constants, the Pinia store
│  └── lib/              — the render pipeline + supporting composables
├── features/
│  ├── upload-image/        — file picker → validate → decode → store
│  ├── crop-image/         — cropperjs wrapper + crop dialog
│  ├── image-adjustments/     — brightness/contrast/saturation/grayscale controls
│  ├── reset-editor/        — discard operations, keep the original
│  ├── view-original/        — view the untouched source without losing edits
│  └── export-image/        — export the edited PNG and the operations JSON
└── shared/
   ├── ui/               — dumb, reusable components (LabeledSlider, PanelSection, EmptyState)
   ├── lib/               — file I/O, canvas, math and validation helpers
   └── types/              — generic utility types (Nullable<T>, Dimensions)
```

There is no `shared/api` layer: this app has no backend, so there is nothing to
isolate networking from — adding one would just be an empty abstraction.

## Image editing pipeline

The pipeline is deliberately a single, pure function:
[`renderImageToCanvas`](src/entities/image/lib/renderImageToCanvas.ts). It takes a
`<canvas>`, the decoded original `HTMLImageElement`, and the current
`ImageOperations`, and:

1. Resolves the crop rectangle (`resolveSourceRect.ts`) — the stored crop, or the full
  image if none was applied.
2. Builds a native CSS `filter` string from the filter values
  (`createCanvasFilterString.ts`), e.g. `brightness(1.15) contrast(0.9) saturate(1.2)
  grayscale(0)` — using the canvas 2D context's own `ctx.filter` support rather than
  manual per-pixel math.
3. Sizes the canvas to the crop and draws the source image into it through that filter.

Both the **live preview** (`widgets/editor/ui/ImagePreviewCanvas.vue`, via
`useImagePreview`) and the **full-resolution export**
(`features/export-image/lib/exportImageAsPng.ts`) call this exact same function. There
is only one rendering code path in the app, so the exported file is guaranteed to be a
pixel-accurate match of what was on screen — there's no separate "export renderer" that
could drift out of sync with the preview.

The original image is decoded once into an `HTMLImageElement` by
`useOriginalImageElement` (cached in a `shallowRef`, re-decoded only if the source
changes) — that element is only ever read from by the pipeline, never written to.

## Operation model

All edits are represented as plain, serializable data — never as pixels:

```ts
interface CropData {
 x: number
 y: number
 width: number
 height: number
}

interface FilterSettings {
 brightness: number // -100..100, 0 = unchanged
 contrast: number  // -100..100, 0 = unchanged
 saturation: number // -100..100, 0 = unchanged
 grayscale: boolean
}

interface ImageOperations {
 crop: CropData | null
 filters: FilterSettings
}
```

`CropData` is always expressed in the **original image's own pixel coordinates**, not
the on-screen/scaled size — that's what lets the exact same crop be re-applied to the
full-resolution original at export time, even though the user drew it on a
scaled-down preview.

Exporting operations serializes this into an `ExportPayload` (currently identical in
shape to `ImageOperations`, but kept as its own named type since the two can evolve
independently — one is internal state, the other is a public file format):

```json
{
 "crop": { "x": 120, "y": 50, "width": 800, "height": 500 },
 "filters": { "brightness": 15, "contrast": -10, "saturation": 20, "grayscale": true }
}
```

Given the original file and this JSON, the edited image can be reproduced exactly by
replaying it through `renderImageToCanvas`.

## Non-destructive editing

This is the constraint the whole app is designed around: **the uploaded file is never
mutated, resampled, or overwritten.**

- The Pinia store (`entities/image/model/image.store.ts`) holds the original image as
 a `{ src, width, height }` reference set once on upload, plus the current
 `ImageOperations`. It never stores rendered/derived pixel data.
- Every visible or exported pixel is produced fresh from `original + operations`
 through `renderImageToCanvas`. Nothing ever writes back into the original image
 element or its source data.
- **Reset** simply clears `operations` back to defaults — the original reference is
 untouched, so this is instant and lossless.
- **View Original** renders an `<img>` bound directly to the store's `original.src`,
 completely independent of the current `operations` — closing that view doesn't
 discard anything, because nothing was changed to begin with.
- **Crop** never rasterizes a cropped bitmap; it only stores the rectangle. Reopening
 the crop tool re-seeds cropperjs from that stored rectangle (read fresh each time,
 not captured once), so repeated crop/adjust cycles stay consistent with the original.

The practical benefit: every operation is cheap, reversible, and replayable, and the
export pipeline can never diverge from the preview because they're the same function.

## Installation

Requires Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

## Available scripts

| Script         | Description                                    |
| ------------------ | -------------------------------------------------------- |
| `npm run dev`     | Start the Vite dev server with HMR.                    |
| `npm run build`    | Type-check (`vue-tsc -b`) and build for production.           |
| `npm run preview`   | Serve the production build locally.                       |
| `npm run type-check` | Type-check only, no bundling.                          |
| `npm run lint`    | Lint `.ts`/`.vue` files with ESLint.                        |
| `npm run lint:fix`  | Lint and auto-fix.                                     |
| `npm run format`   | Format `src/**/*.{ts,vue,css}` with Prettier.                    |

There is no test runner configured yet — see Future improvements.

## Future improvements

- **Unit tests.** The render pipeline (`renderImageToCanvas`, `resolveSourceRect`,
 `createCanvasFilterString`) and store actions are pure/deterministic by design
 specifically so they're easy to cover with unit tests (e.g. Vitest) — none are wired
 up yet.
- **Undo/redo.** Since operations are already a small plain object, adding a history
 stack of `ImageOperations` snapshots would be a small, additive change.
- **More operations.** Rotation, flip, and additional filters would each be a new
 `features/*` slice plus a small extension to `FilterSettings`/`renderImageToCanvas`,
 following the same shape as the existing filters.
- **Import operations JSON.** Exporting is implemented; a matching "apply this JSON to
 an original image" import would close the loop for sharing/reproducing edits.
- **Shared decoded-image cache.** `upload-image` and `export-image` each decode the
 original independently via `useOriginalImageElement`; for very large images, hoisting
 a single decoded element at the widget level and passing it down would avoid a
 redundant decode.
- **Web Worker export.** For very large images, moving the final canvas render/PNG
 encode off the main thread would keep the UI responsive during export.
