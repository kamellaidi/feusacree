import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const CopyRequest = ({ text }) => {
  const { t } = useTranslation('quote');
  const [result, setResult] = useState(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setResult('done');
    } catch {
      setResult('failed');
    }
  };

  return (
    <div className="copy-request">
      <button type="button" className="button-secondary" onClick={copy}>
        <span role="status">{t(result === 'done' ? 'copy.done' : 'copy.action')}</span>
      </button>
      {result === 'failed' && (
        <>
          <p role="alert">{t('copy.failed')}</p>
          <pre>{text}</pre>
        </>
      )}
    </div>
  );
};

export default CopyRequest;
