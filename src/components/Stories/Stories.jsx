import { useTranslation } from 'react-i18next';
import Marked from '../Marked';
import './stories.css';

// Clients réels uniquement. `quote` (dans stories.json) est facultatif :
// il ne s'ajoute qu'avec les mots du client et son accord.
const CLIENTS = ['mohand', 'soufiane'];

const Stories = () => {
  const { t } = useTranslation('stories');

  return (
    <section id="clients" className="stories">
      <h2>{t('title')}</h2>
      <div className="stories-list">
        {CLIENTS.map((id) => {
          const quote = t(`items.${id}.quote`, { defaultValue: '' });
          return (
            <article key={id}>
              <h3>{t(`items.${id}.name`)}</h3>
              <p className="story-job">{t(`items.${id}.job`)}</p>
              <p><Marked>{t(`items.${id}.need`)}</Marked></p>
              <p><Marked>{t(`items.${id}.done`)}</Marked></p>
              {quote && <blockquote>{quote}</blockquote>}
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Stories;
