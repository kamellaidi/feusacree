import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LETTERS } from '../../demos/logic';

const SahlaDemo = () => {
  const { t } = useTranslation('demos');
  const [digit, setDigit] = useState('9');
  const letter = LETTERS.find((l) => l.digit === digit);

  return (
    <div className="demo demo-sahla">
      <div className="digits" role="group" aria-label={t('sahla.choose')}>
        {LETTERS.map((l) => (
          <button key={l.digit} type="button" aria-pressed={l.digit === digit} onClick={() => setDigit(l.digit)}>{l.digit}</button>
        ))}
      </div>
      <div className="word" role="status">
        <p className="word-latin"><b>{digit}</b>{letter.word.slice(1)}</p>
        <p className="word-arabic" lang="ar" dir="rtl">{letter.arabicWord}</p>
        <p>{t(`sahla.words.${digit}`)}</p>
        <p className="word-sound">{t('sahla.letter', { digit })} <span lang="ar">{letter.arabic}</span>, {t(`sahla.sounds.${digit}`)}</p>
      </div>
    </div>
  );
};

export default SahlaDemo;
