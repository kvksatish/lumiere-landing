import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export type LayerProps = {
  children: React.ReactNode;
  /**
   * Parallax depth. 0 = far/subtle (moves little), 1 = near/pronounced.
   * Midground uses a low depth, foreground a high one, so they animate with a
   * sense of distance while the background stays locked behind them.
   */
  depth?: number;
};

/**
 * An animated layer. Provides the shared, reusable motion for a scene's
 * midground and foreground: a spring entrance (fade + rise + scale) whose
 * intensity scales with `depth`, plus a gentle continuous float. Assets placed
 * inside keep their own independent <Prop> controls on top of this.
 */
export const Layer: React.FC<LayerProps> = ({children, depth = 1}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({frame, fps, config: {damping: 200, mass: 0.6}});
  const rise = interpolate(enter, [0, 1], [40 * depth, 0]);
  const fade = interpolate(enter, [0, 1], [0, 1]);
  const scale = interpolate(enter, [0, 1], [1 - 0.08 * depth, 1]);

  // Slow sinusoidal drift so the layer keeps breathing after it settles.
  const float = Math.sin(frame / (fps * (2.2 - depth))) * 6 * depth;

  return (
    <AbsoluteFill
      style={{
        transform: `translateY(${rise + float}px) scale(${scale})`,
        opacity: fade,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
