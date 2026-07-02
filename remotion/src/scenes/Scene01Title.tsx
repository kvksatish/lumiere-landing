import {Prop} from '../components/Prop';
import {Scene} from '../components/Scene';
import {theme} from '../theme';

/** Scene 1 — hero title card. */
export const Scene01Title: React.FC = () => {
  return (
    <Scene
      midground={
        <>
          <Prop x={-30} y={-8} scale={2.4} rotate={-12} enter="fade" opacity={0.5}>
            <Ring />
          </Prop>
          <Prop x={32} y={18} scale={1.6} rotate={8} enter="fade" delay={6} opacity={0.4}>
            <Ring />
          </Prop>
        </>
      }
      foreground={
        <>
          <Prop y={-6} enter="rise">
            <div
              style={{
                color: theme.colors.paper,
                fontFamily: theme.font,
                fontSize: 180,
                fontWeight: 800,
                letterSpacing: -6,
              }}
            >
              LUMIÈRE
            </div>
          </Prop>
          <Prop y={9} enter="rise" delay={10}>
            <div
              style={{
                color: theme.colors.gold,
                fontFamily: theme.font,
                fontSize: 46,
                fontWeight: 400,
                letterSpacing: 8,
                textTransform: 'uppercase',
              }}
            >
              Property staging, reimagined
            </div>
          </Prop>
        </>
      }
    />
  );
};

const Ring: React.FC = () => (
  <div
    style={{
      width: 260,
      height: 260,
      borderRadius: '50%',
      border: `2px solid ${theme.colors.gold}`,
    }}
  />
);
