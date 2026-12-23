import { useTranslation } from 'react-i18next';
import { switchLanguage } from '../../i18n';
import useScrollPosition from './useScrollPosition';
import './header.css';

const LINKS = { metier: 'cases', demos: 'demos', clients: 'clients', parcours: 'background' };
const SECTIONS = Object.keys(LINKS);

const Header = ({ onHome }) => {
  const { t, i18n } = useTranslation();
  const { current, scrolled } = useScrollPosition(SECTIONS);
  const otherLang = i18n.resolvedLanguage === 'en' ? 'fr' : 'en';

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <a className="skip-link" href="#devis">{t('nav.skip')}</a>
      <a className="header-name" href="#devis" onClick={onHome}>
        <img src="/favicon.svg" alt="" width="40" height="40" />
        <span>
          <span className="header-title">Kamel Laidi</span>
          <span className="header-job">{t('nav.job')}</span>
        </span>
      </a>
      <nav aria-label="Navigation">
        {SECTIONS.map((id) => (
          <a key={id} href={`#${id}`} aria-current={id === current ? 'true' : undefined}>{t(`nav.${LINKS[id]}`)}</a>
        ))}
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
