import { useTranslation } from 'react-i18next';
import { Code, Layout } from 'lucide-react';

const ViewToggle = ({ isShowingCode, onToggle }) => {
  const { t } = useTranslation('common');

  return (
    <div className="view-toggle">
      <button
        type="button"
        className="toggle-button"
        onClick={() => onToggle(false)}
        aria-pressed={!isShowingCode}
      >
        <Layout size={18} aria-hidden="true" />
        {t('modal.view_interface')}
      </button>
      <button
        type="button"
        className="toggle-button"
        onClick={() => onToggle(true)}
        aria-pressed={isShowingCode}
      >
        <Code size={18} aria-hidden="true" />
        {t('modal.view_code')}
      </button>
    </div>
  );
};

export default ViewToggle;
