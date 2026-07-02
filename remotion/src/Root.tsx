import {Composition, Series} from 'remotion';
import {Scene01Title} from './scenes/Scene01Title';
import {Scene02Features} from './scenes/Scene02Features';
import {Scene03Cta} from './scenes/Scene03Cta';
import {theme} from './theme';

const SCENES = [
  {id: 'Scene01-Title', component: Scene01Title},
  {id: 'Scene02-Features', component: Scene02Features},
  {id: 'Scene03-Cta', component: Scene03Cta},
] as const;

/** The full reel: every scene played back to back over the locked background. */
const Lumiere: React.FC = () => {
  return (
    <Series>
      {SCENES.map((scene) => (
        <Series.Sequence
          key={scene.id}
          durationInFrames={theme.sceneDurationInFrames}
        >
          <scene.component />
        </Series.Sequence>
      ))}
    </Series>
  );
};

export const RemotionRoot: React.FC = () => {
  const base = {
    fps: theme.fps,
    width: theme.width,
    height: theme.height,
  };

  return (
    <>
      {/* The stitched-together reel. */}
      <Composition
        id="Lumiere"
        component={Lumiere}
        durationInFrames={theme.sceneDurationInFrames * SCENES.length}
        {...base}
      />

      {/* Each scene is also its own composition for isolated editing/rendering. */}
      {SCENES.map((scene) => (
        <Composition
          key={scene.id}
          id={scene.id}
          component={scene.component}
          durationInFrames={theme.sceneDurationInFrames}
          {...base}
        />
      ))}
    </>
  );
};
