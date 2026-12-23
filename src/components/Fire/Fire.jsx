import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pause, Play } from 'lucide-react';
import video from '../../assets/fire.mp4';
import poster from '../../assets/fire-poster.webp';
import './fire.css';

const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Le feu prend à mesure que la demande se remplit : `heat` va de 0 à 1,
// et dépasse 1 quand la demande est envoyée.
const Fire = ({ heat }) => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const [playing, setPlaying] = useState(() => !prefersStill());

  useEffect(() => {
    if (playing) ref.current.play().catch(() => setPlaying(false));
    else ref.current.pause();
  }, [playing]);

  return (
    <>
      <div className="fire" style={{ '--heat': heat }} aria-hidden="true">
        <video ref={ref} src={video} poster={poster} preload={playing ? 'auto' : 'none'} loop muted playsInline tabIndex={-1} />
      </div>
      <button
        type="button"
        className="fire-toggle"
        onClick={() => setPlaying(!playing)}
        aria-label={t(playing ? 'fire.pause' : 'fire.play')}
      >
        {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
      </button>
    </>
  );
};

export default Fire;
