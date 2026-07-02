# Lumiere Remotion

[Remotion](https://remotion.dev) project for producing Lumiere marketing videos
programmatically with React. Kept isolated from the static landing page in the
repository root so the site stays dependency-free and its no-build Vercel
deployment is unaffected.

## Setup

```bash
cd remotion
npm install
```

## Develop

Open the Remotion Studio to preview and edit compositions live:

```bash
npm run dev
```

## Render

```bash
npm run render Lumiere out/lumiere.mp4          # the full reel
npm run render Scene01-Title out/scene01.mp4    # a single scene
```

## The scene pattern

Every scene reuses one three-layer pattern, so a new scene only needs to supply
its assets — never its own structure or motion.

```
┌─────────────────────────────────────────┐
│ Foreground  — animated, near parallax    │  hero <Prop> assets
│ Midground   — animated, far parallax     │  secondary <Prop> assets
│ Background   — LOCKED, identical always   │  never changes between scenes
└─────────────────────────────────────────┘
```

- **`components/Background.tsx`** — the locked background. It takes no props and
  does not read the current frame, so it renders identically in every scene:
  the background "remains the same across all scenes" by construction.
- **`components/Layer.tsx`** — an animated layer with a `depth` (parallax). The
  midground uses a low depth, the foreground a high one. Provides the shared
  spring entrance + gentle float.
- **`components/Scene.tsx`** — the reusable shell. Stacks Background + midground
  Layer + foreground Layer. A concrete scene passes only `midground` and
  `foreground` content.
- **`components/Prop.tsx`** — one positioned asset with **full control**:
  `x`, `y` (% offset from center), `scale`, `rotate`, `opacity`, plus an
  optional per-asset `enter` animation (`fade` / `rise` / `pop` / `slideLeft` /
  `slideRight`) with `delay`. Every visible element in a scene is a `<Prop>`.

### Adding a scene

```tsx
// src/scenes/Scene04Foo.tsx
import {Prop} from '../components/Prop';
import {Scene} from '../components/Scene';

export const Scene04Foo: React.FC = () => (
  <Scene
    midground={<Prop x={-20} scale={1.4} enter="fade">…</Prop>}
    foreground={<Prop y={-6} scale={2} rotate={-4} enter="rise">…</Prop>}
  />
);
```

Then register it in `src/Root.tsx` by adding it to the `SCENES` array — it
becomes both its own composition and part of the stitched `Lumiere` reel.

## Browser executable

Remotion normally downloads and manages its own Chromium. In sandboxed or CI
environments that block that download, point Remotion at a pre-installed
browser (an old-headless-mode `headless_shell` build) instead:

```bash
export REMOTION_BROWSER_EXECUTABLE=/path/to/headless_shell
npm run render Lumiere out/lumiere.mp4
```

`remotion.config.ts` reads this variable automatically when set.
