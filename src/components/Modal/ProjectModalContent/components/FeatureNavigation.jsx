import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const FeatureNavigation = ({ current, total, onPrev, onNext }) => {
  const { t } = useTranslation();

  return (
    <div className="feature-navigation">
      <button type="button" className="icon-button" onClick={onPrev} aria-label={t('modal.prev')}>
        <ChevronLeft size={22} aria-hidden="true" />
      </button>
      <span role="status">{t('modal.position', { current, total })}</span>
      <button type="button" className="icon-button" onClick={onNext} aria-label={t('modal.next')}>
        <ChevronRight size={22} aria-hidden="true" />
      </button>
    </div>
  );
};

export default FeatureNavigation;
