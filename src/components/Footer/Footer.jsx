import { useTranslation } from 'react-i18next';
import './footer.css';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <p className="footer-title">{t('footer.title')}</p>
      <a className="button-primary" href="#devis">{t('nav.quote')}</a>
      <ul>
        <li>{t('footer.place')}</li>
        <li><a href="#metier">{t('nav.cases')}</a></li>
        <li><a href="#demos">{t('nav.demos')}</a></li>
        <li><a href="#clients">{t('nav.clients')}</a></li>
        <li><a href="#parcours">{t('nav.background')}</a></li>
      </ul>
    </footer>
  );
};

export default Footer;
