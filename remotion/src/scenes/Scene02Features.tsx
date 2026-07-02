import {Prop} from '../components/Prop';
import {Scene} from '../components/Scene';
import {theme} from '../theme';

const FEATURES = [
  {x: -34, label: 'Stage', glyph: '◈'},
  {x: 0, label: 'Light', glyph: '✦'},
  {x: 34, label: 'Sell', glyph: '➜'},
];

/** Scene 2 — three feature cards staggered in. */
export const Scene02Features: React.FC = () => {
  return (
    <Scene
      midground={
        <Prop y={-26} scale={1} enter="fade">
          <div
            style={{
              color: theme.colors.mist,
              fontFamily: theme.font,
              fontSize: 40,
              fontWeight: 300,
              letterSpacing: 6,
              textTransform: 'uppercase',
            }}
          >
            What we do
          </div>
        </Prop>
      }
      foreground={
        <>
          {FEATURES.map((f, i) => (
            <Prop key={f.label} x={f.x} y={6} enter="pop" delay={i * 8}>
              <Card glyph={f.glyph} label={f.label} />
            </Prop>
          ))}
        </>
      }
    />
  );
};

const Card: React.FC<{glyph: string; label: string}> = ({glyph, label}) => (
  <div
    style={{
      width: 300,
      height: 360,
      borderRadius: 24,
      background: 'rgba(255,255,255,0.04)',
      border: `1px solid ${theme.colors.gold}`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 28,
      fontFamily: theme.font,
    }}
  >
    <div style={{fontSize: 96, color: theme.colors.gold}}>{glyph}</div>
    <div
      style={{
        fontSize: 44,
        fontWeight: 600,
        color: theme.colors.paper,
        letterSpacing: 2,
      }}
    >
      {label}
    </div>
  </div>
);
