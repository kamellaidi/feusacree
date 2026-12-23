import { useTranslation } from 'react-i18next';
import { PROJECTS } from '../../demos/logic';
import AssistantDemo from './AssistantDemo';
import TaxeeDemo from './TaxeeDemo';
import SeveeDemo from './SeveeDemo';
import LocstoreDemo from './LocstoreDemo';
import SahlaDemo from './SahlaDemo';
import './demos.css';

// `need` pré-remplit une demande similaire.
const DEMOS = [
  { id: 'assistant', Demo: AssistantDemo, need: { need: 'tool' } },
  { id: 'taxee', Demo: TaxeeDemo, need: { need: 'app', appPlatform: 'mobile' } },
  { id: 'sevee', Demo: SeveeDemo, need: { need: 'ai' }, url: 'https://cvtailor.fr/' },
  { id: 'locstore', Demo: LocstoreDemo, need: { need: 'site', siteGoal: 'booking' } },
  { id: 'sahla', Demo: SahlaDemo, need: { need: 'app', appPlatform: 'web' }, url: 'https://sahla-dz.vercel.app/' },
];

const Demos = ({ onRequest }) => {
  const { t } = useTranslation('demos');

  return (
    <section id="demos" className="demos">
      <div className="demos-inner">
        <h2>{t('title')}</h2>
        <p className="demos-intro">{t('intro')}</p>

        {DEMOS.map(({ id, Demo, need, url }) => (
          <article key={id}>
            <div className="demo-text">
              <h3>{PROJECTS[id]}</h3>
              <p>{t(`items.${id}`)}</p>
              <p className="demo-note">{t(`${id}.note`)}</p>
              <div className="demo-actions">
                <button type="button" className="button-primary" onClick={() => onRequest(id, need)} aria-label={`${t('similar')}, ${PROJECTS[id]}`}>
                  {t('similar')}
                </button>
                {url && (
                  <a className="text-link" href={url} target="_blank" rel="noopener noreferrer" aria-label={`${t('open')}, ${PROJECTS[id]}`}>
                    {t('open')}
                  </a>
                )}
              </div>
            </div>
            <Demo />
          </article>
        ))}
      </div>
    </section>
  );
};

export default Demos;
