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
npm run render HelloWorld out/hello.mp4
```

## Compositions

- `HelloWorld` — animated Lumiere title card (`src/HelloWorld.tsx`).

Register new compositions in `src/Root.tsx`.

## Browser executable

Remotion normally downloads and manages its own Chromium. In sandboxed or CI
environments that block that download, point Remotion at a pre-installed
browser (an old-headless-mode `headless_shell` build) instead:

```bash
export REMOTION_BROWSER_EXECUTABLE=/path/to/headless_shell
npm run render HelloWorld out/hello.mp4
```

`remotion.config.ts` reads this variable automatically when set.
