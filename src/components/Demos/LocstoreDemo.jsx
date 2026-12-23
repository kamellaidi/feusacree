import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Minus, Plus } from 'lucide-react';
import { PRICE_PER_DAY, STOCK, getAvailable, getTotal, pickDay } from '../../demos/logic';

// Un lundi fixe : la démo ne dépend pas de la date du jour.
const dayAt = (index) => new Date(2027, 5, 7 + index);

const WEEK = [0, 1, 2, 3, 4, 5, 6];

const LocstoreDemo = () => {
  const { t, i18n } = useTranslation('demos');
  const [range, setRange] = useState({ from: 0, to: 1 });
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const available = getAvailable(range);
  const format = (index, options) => dayAt(index).toLocaleDateString(i18n.resolvedLanguage, options);
  const money = (value) => new Intl.NumberFormat(i18n.resolvedLanguage, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);

  const selectDay = (day) => {
    const next = pickDay(range, day);
    setRange(next);
    setQuantity(Math.min(quantity, getAvailable(next)));
    setAdded(false);
  };

  const changeQuantity = (value) => {
    setQuantity(value);
    setAdded(false);
  };

  return (
    <div className="demo demo-locstore">
      <div className="shop-head">
        <p className="shop-product">{t('locstore.product')}</p>
        <p>{t('locstore.price', { price: money(PRICE_PER_DAY) })}</p>
      </div>
      <p className="shop-hint" id="shop-hint">{t('locstore.hint')}</p>
      <div className="days" role="group" aria-labelledby="shop-hint">
        {WEEK.map((day) => (
          <span key={day} aria-hidden="true">{format(day, { weekday: 'short' }).replace('.', '')}</span>
        ))}
        {STOCK.map((stock, day) => (
          <button
            key={day}
            type="button"
            disabled={stock === 0}
            aria-pressed={day >= range.from && day <= range.to}
            aria-label={t(stock ? 'locstore.day' : 'locstore.day_full', { date: format(day, { weekday: 'long', day: 'numeric', month: 'long' }), count: stock })}
            onClick={() => selectDay(day)}
          >
            {dayAt(day).getDate()}
          </button>
        ))}
      </div>
      <div className="shop-quantity">
        <span>{t('locstore.available', { count: available })}</span>
        <button type="button" aria-label={t('locstore.less')} disabled={quantity <= 1} onClick={() => changeQuantity(quantity - 1)}><Minus size={18} aria-hidden="true" /></button>
        <output>{quantity}</output>
        <button type="button" aria-label={t('locstore.more')} disabled={quantity >= available} onClick={() => changeQuantity(quantity + 1)}><Plus size={18} aria-hidden="true" /></button>
      </div>
      <div className="shop-total">
        <p role="status">{added ? t('locstore.added') : t('locstore.total', { total: money(getTotal(range, quantity)), count: range.to - range.from + 1 })}</p>
        <button type="button" onClick={() => setAdded(true)}>{t('locstore.add')}</button>
      </div>
    </div>
  );
};

export default LocstoreDemo;
