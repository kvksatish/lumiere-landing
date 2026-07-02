import {AbsoluteFill} from 'remotion';
import {Background} from './Background';
import {Layer} from './Layer';

export type SceneProps = {
  /** Animated midground layer content (usually secondary <Prop> assets). */
  midground?: React.ReactNode;
  /** Animated foreground layer content (usually the hero <Prop> assets). */
  foreground?: React.ReactNode;
  /** Override the midground parallax depth. */
  midDepth?: number;
  /** Override the foreground parallax depth. */
  foreDepth?: number;
};

/**
 * The reusable scene pattern. Every scene is composed of exactly three stacked
 * layers:
 *   1. Background — locked, identical across all scenes.
 *   2. Midground  — animated, far parallax.
 *   3. Foreground — animated, near parallax.
 *
 * A concrete scene just supplies its midground/foreground <Prop> assets; all
 * the shared structure and motion lives here.
 */
export const Scene: React.FC<SceneProps> = ({
  midground,
  foreground,
  midDepth = 0.35,
  foreDepth = 1,
}) => {
  return (
    <AbsoluteFill>
      <Background />
      <Layer depth={midDepth}>{midground}</Layer>
      <Layer depth={foreDepth}>{foreground}</Layer>
    </AbsoluteFill>
  );
};
