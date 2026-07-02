import {Prop} from '../components/Prop';
import {Scene} from '../components/Scene';
import {theme} from '../theme';

/** Scene 3 — closing call to action. */
export const Scene03Cta: React.FC = () => {
  return (
    <Scene
      midground={
        <Prop scale={3.2} enter="fade" opacity={0.35}>
          <div
            style={{
              width: 520,
              height: 520,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${theme.colors.gold} 0%, transparent 70%)`,
            }}
          />
        </Prop>
      }
      foreground={
        <>
          <Prop y={-10} enter="rise">
            <div
              style={{
                color: theme.colors.paper,
                fontFamily: theme.font,
                fontSize: 96,
                fontWeight: 800,
                letterSpacing: -2,
                textAlign: 'center',
              }}
            >
              Book a walkthrough
            </div>
          </Prop>
          <Prop y={10} enter="pop" delay={12}>
            <div
              style={{
                padding: '22px 56px',
                borderRadius: 999,
                background: theme.colors.gold,
                color: theme.colors.ink,
                fontFamily: theme.font,
                fontSize: 40,
                fontWeight: 700,
                letterSpacing: 2,
              }}
            >
              lumiere.example
            </div>
          </Prop>
        </>
      }
    />
  );
};
