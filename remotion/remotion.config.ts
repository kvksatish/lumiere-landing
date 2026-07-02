// See all configuration options: https://remotion.dev/docs/config
// Each option also is available as a CLI flag: https://remotion.dev/docs/cli

import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);

// In sandboxed/CI environments where Remotion cannot download its own
// Chromium, point it at a pre-installed browser via REMOTION_BROWSER_EXECUTABLE.
// Left unset on normal machines, Remotion downloads and manages Chromium itself.
if (process.env.REMOTION_BROWSER_EXECUTABLE) {
  Config.setBrowserExecutable(process.env.REMOTION_BROWSER_EXECUTABLE);
}
