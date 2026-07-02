import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export type HelloWorldProps = {
  title: string;
  subtitle: string;
};

export const HelloWorld: React.FC<HelloWorldProps> = ({title, subtitle}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: {damping: 200},
  });

  const subtitleOpacity = interpolate(frame, [20, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #0b0b0f 0%, #1a1a2e 100%)',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Helvetica, Arial, sans-serif',
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          color: '#f5f5f5',
          fontSize: 140,
          fontWeight: 700,
          letterSpacing: -4,
        }}
      >
        {title}
      </div>
      <div
        style={{
          opacity: subtitleOpacity,
          color: '#c0a062',
          fontSize: 44,
          fontWeight: 400,
          marginTop: 16,
        }}
      >
        {subtitle}
      </div>
    </AbsoluteFill>
  );
};
