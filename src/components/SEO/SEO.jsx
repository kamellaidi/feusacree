import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';

// À modifier ici et dans index.html, robots.txt et sitemap.xml si le domaine change.
const SITE_URL = 'https://kamellaidi.vercel.app/';

// Les balises françaises sont aussi écrites en dur dans index.html, pour les robots
// (LinkedIn, Slack…) qui n'exécutent pas JavaScript.
const Seo = () => {
  const { t, i18n } = useTranslation('seo');
  const lang = i18n.resolvedLanguage;
  const url = lang === 'en' ? `${SITE_URL}?lng=en` : SITE_URL;

  return (
    <Helmet>
      <title>{t('title')}</title>
      <meta name="description" content={t('description')} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={t('title')} />
      <meta property="og:description" content={t('description')} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content={lang === 'en' ? 'en_GB' : 'fr_FR'} />
    </Helmet>
  );
};

export default Seo;
