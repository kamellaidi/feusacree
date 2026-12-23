import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { POINTS, readReport } from '../../demos/logic';

// Deux points déjà contrôlés : un seul geste suffit pour voir le rapport se débloquer.
const START = { lighting: 'ok', doors: 'ko' };

const AssistantDemo = () => {
  const { t } = useTranslation('demos');
  const [checks, setChecks] = useState(START);
  const [signed, setSigned] = useState(false);
  const { missing, toFix, ready } = readReport(checks);
  const names = (list) => list.map((p) => t(`assistant.points.${p}`).toLowerCase()).join(', ');

  const reset = () => {
    setChecks(START);
    setSigned(false);
  };

  return (
    <div className="sheet" role="group" aria-label={t('assistant.label')}>
      <p className="sheet-title">{t('assistant.sheet')}</p>
      <p className="sheet-place">{t('assistant.place')}</p>

      {POINTS.map((point) => (
        <fieldset key={point} disabled={signed}>
          <legend>{t(`assistant.points.${point}`)}</legend>
          {['ok', 'ko'].map((value) => (
            <label key={value} className={`check check-${value}`}>
              <input
                type="radio"
                name={`check-${point}`}
                checked={checks[point] === value}
                onChange={() => setChecks({ ...checks, [point]: value })}
              />
              <span>{t(`assistant.${value}`)}</span>
            </label>
          ))}
        </fieldset>
      ))}

      <div className="sheet-report" role="status">
        <p className="sheet-verdict">
          {t(signed ? 'assistant.signed' : ready ? 'assistant.ready' : 'assistant.blocked')}
        </p>
        <p>
          {signed && t('assistant.signed_note')}
          {!signed && !ready && t('assistant.missing', { points: names(missing) })}
          {!signed && ready && (toFix.length > 0 ? t('assistant.to_fix', { points: names(toFix) }) : t('assistant.all_good'))}
        </p>
      </div>

      {signed ? (
        <button type="button" className="sheet-button is-light" onClick={reset}>{t('assistant.again')}</button>
      ) : (
        <button type="button" className="sheet-button" disabled={!ready} onClick={() => setSigned(true)}>{t('assistant.sign')}</button>
      )}
    </div>
  );
};

export default AssistantDemo;
