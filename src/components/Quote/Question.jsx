import { useTranslation } from 'react-i18next';
import { ArrowLeft, Check } from 'lucide-react';
import { isAnswered } from '../../quote/flow';

const Question = ({ headingRef, question, value, position, onChoose, onNext, onBack, onFinish }) => {
  const { t } = useTranslation('quote');
  const { id, options, multi } = question;
  const answered = isAnswered(value);
  const isSelected = (option) => (multi ? value?.includes(option) : value === option) ?? false;

  return (
    <div className="step">
      {onBack && (
        <div className="step-top">
          <button type="button" className="button-quiet" onClick={onBack}>
            <ArrowLeft size={18} aria-hidden="true" />
            {t(position.current === 2 ? 'nav.home' : 'nav.back')}
          </button>
          <p className="step-position">{t('nav.step', position)}</p>
        </div>
      )}
      <h2 id="question-title" ref={headingRef} tabIndex={-1}>{t(`questions.${id}.label`)}</h2>
      {multi && <p className="step-hint" id="question-hint">{t('nav.multi')}</p>}

      <div
        className="options"
        role="group"
        aria-labelledby="question-title"
        aria-describedby={multi ? 'question-hint' : undefined}
      >
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className="option"
            aria-pressed={isSelected(option)}
            onClick={() => onChoose(option)}
          >
            <span>{t(`questions.${id}.options.${option}`)}</span>
            {isSelected(option) && <Check size={20} aria-hidden="true" />}
          </button>
        ))}
      </div>

      {onBack && (
        <div className="step-actions">
          <button type="button" className={answered ? 'button-primary' : 'button-secondary'} onClick={onNext}>
            {t(answered ? 'nav.next' : 'nav.skip')}
          </button>
          <button type="button" className="text-link" onClick={onFinish}>{t('nav.finish')}</button>
        </div>
      )}
    </div>
  );
};

export default Question;
