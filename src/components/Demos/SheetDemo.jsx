import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { POINTS, readReport } from '../../demos/logic';

// Deux points déjà contrôlés : un seul geste suffit pour voir le rapport se débloquer.
const START = { lighting: 'ok', doors: 'ko' };

const SheetDemo = () => {
  const { t } = useTranslation('demos');
  const [checks, setChecks] = useState(START);
  const [signed, setSigned] = useState(false);
  const { missing, toFix, ready } = readReport(checks);
  const names = (list) => list.map((p) => t(`sheet.points.${p}`).toLowerCase()).join(', ');

  const reset = () => {
    setChecks(START);
    setSigned(false);
  };

  return (
    <div className="sheet" role="group" aria-label={t('sheet.label')}>
      <p className="sheet-title">{t('sheet.sheet')}</p>
      <p className="sheet-place">{t('sheet.place')}</p>

      {POINTS.map((point) => (
        <fieldset key={point} disabled={signed}>
          <legend>{t(`sheet.points.${point}`)}</legend>
          {['ok', 'ko'].map((value) => (
            <label key={value} className={`check check-${value}`}>
              <input
                type="radio"
                name={`check-${point}`}
                checked={checks[point] === value}
                onChange={() => setChecks({ ...checks, [point]: value })}
              />
              <span>{t(`sheet.${value}`)}</span>
            </label>
          ))}
        </fieldset>
      ))}

      <div className="sheet-report" role="status">
        <p className="sheet-verdict">
          {t(signed ? 'sheet.signed' : ready ? 'sheet.ready' : 'sheet.blocked')}
        </p>
        <p>
          {signed && t('sheet.signed_note')}
          {!signed && !ready && t('sheet.missing', { points: names(missing) })}
          {!signed && ready && (toFix.length > 0 ? t('sheet.to_fix', { points: names(toFix) }) : t('sheet.all_good'))}
        </p>
      </div>

      {signed ? (
        <button type="button" className="sheet-button is-light" onClick={reset}>{t('sheet.again')}</button>
      ) : (
        <button type="button" className="sheet-button" disabled={!ready} onClick={() => setSigned(true)}>{t('sheet.sign')}</button>
      )}
    </div>
  );
};

export default SheetDemo;
