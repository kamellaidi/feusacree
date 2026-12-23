import { useTranslation } from 'react-i18next';
import './cases.css';

// Un problème de client, ce que j'ai fait dans ce cas, et la demande qui correspond.
const CASES = [
  ['paper', { need: 'tool', toolPain: ['forms'], toolStack: ['nothing'] }],
  ['errors', { need: 'tool', toolPain: ['reports'] }],
  ['silos', { need: 'data', dataGoal: ['connect'] }],
  ['figures', { need: 'data', dataGoal: ['dashboard'] }],
  ['change', { need: 'lead' }],
  ['ai', { need: 'ai' }],
];

const Cases = ({ onRequest }) => {
  const { t } = useTranslation('cases');

  return (
    <section id="metier" className="cases">
      <div className="cases-head">
        <h2>{t('title')}</h2>
        <p>{t('intro')}</p>
      </div>
      <ul>
        {CASES.map(([id, need]) => (
          <li key={id}>
            <h3>{t(`items.${id}.problem`)}</h3>
            <p>{t(`items.${id}.done`)}</p>
            <button type="button" className="button-secondary" onClick={() => onRequest(need)} aria-label={`${t('cta')} : ${t(`items.${id}.problem`)}`}>
              {t('cta')}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Cases;
