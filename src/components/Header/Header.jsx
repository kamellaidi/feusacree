import { useTranslation } from 'react-i18next';
import { switchLanguage } from '../../i18n';
import './header.css';

const Header = ({ onHome }) => {
  const { t, i18n } = useTranslation();
  const otherLang = i18n.resolvedLanguage === 'en' ? 'fr' : 'en';

  return (
    <header className="header">
      <a className="skip-link" href="#devis">{t('nav.skip')}</a>
      <a className="header-name" href="#devis" onClick={onHome} aria-label={t('nav.home')}>Kamel Laidi</a>
      <nav aria-label="Navigation">
        <a href="#metier">{t('nav.cases')}</a>
        <a href="#demos">{t('nav.demos')}</a>
        <a href="#clients">{t('nav.clients')}</a>
        <a href="#parcours">{t('nav.background')}</a>
      </nav>
      <button type="button" className="header-lang" lang={otherLang} onClick={switchLanguage} aria-label={`${t('nav.switch_lang')}, ${t('nav.switch_label')}`}>
        {t('nav.switch_lang')}
      </button>
      <a className="button-primary header-cta" href="#devis">
        <span className="long">{t('nav.quote')}</span>
        <span className="short">{t('nav.quote_short')}</span>
      </a>
    </header>
  );
};

export default Header;
