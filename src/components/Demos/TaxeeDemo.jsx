import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CarTaxiFront } from 'lucide-react';
import { SHIFT, readShift } from '../../demos/logic';

const TaxeeDemo = () => {
  const { t, i18n } = useTranslation('demos');
  const [totals, setTotals] = useState(SHIFT);
  const { collected, gap, vat } = readShift(totals);
  const euros = (cents) => (cents / 100).toLocaleString(i18n.resolvedLanguage, { style: 'currency', currency: 'EUR' });

  let message = t('taxee.invalid');
  if (gap === 0) message = t('taxee.balanced');
  else if (gap !== null) message = t(gap > 0 ? 'taxee.short' : 'taxee.over', { amount: euros(Math.abs(gap)) });

  return (
    <div className="demo demo-taxee">
      <p className="taxi-head"><CarTaxiFront size={22} aria-hidden="true" />{t('taxee.heading')}</p>
      <div className="taxi-body">
        {Object.keys(SHIFT).map((key) => (
          <label key={key}>
            <span>{t(`taxee.fields.${key}`)}</span>
            <span className="taxi-amount">
              <input
                type="text"
                inputMode="decimal"
                autoComplete="off"
                maxLength={8}
                value={totals[key]}
                onChange={(event) => setTotals({ ...totals, [key]: event.target.value })}
              />
              <span aria-hidden="true">€</span>
            </span>
          </label>
        ))}
        <p className={`taxi-gap ${gap === 0 ? 'is-ok' : ''}`} role="status">{message}</p>
        <dl>
          <div><dt>{t('taxee.collected')}</dt><dd>{gap === null ? '…' : euros(collected)}</dd></div>
          <div><dt>{t('taxee.vat')}</dt><dd>{gap === null ? '…' : euros(vat)}</dd></div>
        </dl>
      </div>
    </div>
  );
};

export default TaxeeDemo;
