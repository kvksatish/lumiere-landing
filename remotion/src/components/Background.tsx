import {AbsoluteFill} from 'remotion';
import {theme} from '../theme';

/**
 * The locked background. Intentionally has NO props and NO dependency on the
 * current frame, so it renders byte-for-byte identically in every scene — the
 * background "remains the same across all scenes" by construction.
 */
export const Background: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(120% 120% at 50% 0%, ${theme.colors.inkSoft} 0%, ${theme.colors.ink} 60%)`,
      }}
    >
      {/* Faint blueprint grid. */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(rgba(192,160,98,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(192,160,98,0.06) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />
      {/* Vignette to seat the layers above it. */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(90% 90% at 50% 45%, transparent 55%, rgba(0,0,0,0.55) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
