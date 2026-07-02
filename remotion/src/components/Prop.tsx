import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export type EnterAnim =
  | 'none'
  | 'fade'
  | 'rise'
  | 'pop'
  | 'slideLeft'
  | 'slideRight';

export type PropProps = {
  children: React.ReactNode;
  /** Horizontal position as a % offset from scene center. 0 = center. */
  x?: number;
  /** Vertical position as a % offset from scene center. 0 = center. */
  y?: number;
  /** Uniform scale applied to the asset. */
  scale?: number;
  /** Rotation in degrees. */
  rotate?: number;
  /** Base opacity, multiplied by any entrance animation. */
  opacity?: number;
  /** Per-asset entrance animation. */
  enter?: EnterAnim;
  /** Frames to wait before this asset's entrance begins. */
  delay?: number;
  /** Stacking order within its layer. */
  zIndex?: number;
};

/**
 * A single positioned asset with full scale / position / rotation / opacity
 * control, plus an optional self-contained entrance animation. Every visible
 * element in a scene is a <Prop>, so the whole scene is prop-driven.
 */
export const Prop: React.FC<PropProps> = ({
  children,
  x = 0,
  y = 0,
  scale = 1,
  rotate = 0,
  opacity = 1,
  enter = 'none',
  delay = 0,
  zIndex,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const progress =
    enter === 'none'
      ? 1
      : spring({
          frame: frame - delay,
          fps,
          config: {damping: 200, mass: 0.7},
        });

  let animOpacity = 1;
  let animScale = 1;
  let dx = 0; // px
  let dy = 0; // px

  switch (enter) {
    case 'fade':
      animOpacity = progress;
      break;
    case 'rise':
      animOpacity = progress;
      dy = interpolate(progress, [0, 1], [48, 0]);
      break;
    case 'pop':
      animOpacity = progress;
      animScale = interpolate(progress, [0, 1], [0.6, 1]);
      break;
    case 'slideLeft':
      animOpacity = progress;
      dx = interpolate(progress, [0, 1], [80, 0]);
      break;
    case 'slideRight':
      animOpacity = progress;
      dx = interpolate(progress, [0, 1], [-80, 0]);
      break;
    default:
      break;
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: `${50 + x}%`,
        top: `${50 + y}%`,
        transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(${
          scale * animScale
        }) rotate(${rotate}deg)`,
        opacity: opacity * animOpacity,
        zIndex,
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
};
