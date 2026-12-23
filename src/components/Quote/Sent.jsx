import { useTranslation } from 'react-i18next';

const Sent = ({ headingRef, quote, contact }) => {
  const { t } = useTranslation('quote');
  const suffix = quote.answers.need === 'hire' ? '_hire' : '';

  return (
    <div className="step sent">
      <h2 ref={headingRef} tabIndex={-1}>{t(`sent.title${suffix}`)}</h2>
      <p>{t('sent.body', contact)}</p>
      <div className="step-actions">
        <button type="button" className="button-secondary" onClick={quote.restart}>{t('sent.again')}</button>
        <a className="text-link" href="#projets">{t('see_projects')}</a>
      </div>
    </div>
  );
};

export default Sent;
