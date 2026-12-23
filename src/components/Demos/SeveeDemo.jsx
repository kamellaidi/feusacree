import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { OFFERS, tailorCv } from '../../demos/logic';

const SeveeDemo = () => {
  const { t } = useTranslation('demos');
  const [offer, setOffer] = useState('shop');

  return (
    <div className="demo demo-sevee">
      <div className="demo-choice" role="group" aria-label={t('sevee.choose')}>
        {Object.keys(OFFERS).map((id) => (
          <button key={id} type="button" aria-pressed={offer === id} onClick={() => setOffer(id)}>
            {t(`sevee.offers.${id}`)}
          </button>
        ))}
      </div>
      <div className="cv" role="status">
        <p className="cv-name">{t('sevee.person')}</p>
        <p className="cv-title">{t(`sevee.titles.${offer}`)}</p>
        <ul key={offer}>
          {tailorCv(offer).map((line) => (
            <li key={line}>
              {OFFERS[offer].includes(line) ? <mark>{t(`sevee.lines.${line}`)}</mark> : t(`sevee.lines.${line}`)}
            </li>
          ))}
        </ul>
        <p className="cv-missing">{t(`sevee.missing.${offer}`)}</p>
      </div>
    </div>
  );
};

export default SeveeDemo;
