import { useTranslation } from 'react-i18next';
import './background.css';

const SKILLS = [
  ['frontend', ['JavaScript ES6+', 'React.js', 'Redux', 'HTML5', 'CSS3']],
  ['backend', ['Node.js', 'API REST', 'Webhooks', 'Express', 'PHP', 'Laravel']],
  ['databases', ['SQL Server', 'SAP HANA', 'PostgreSQL', 'MongoDB']],
  ['sap', ['SAP Analytics Cloud', 'SAP BAS', 'Daxium']],
  ['tools', ['Git', 'GitHub']],
  ['learning', ['Vue.js', 'CAPM']],
];

const Background = ({ onHire }) => {
  const { t } = useTranslation('experience');

  return (
    <section id="parcours" className="background">
      <h2>{t('title')}</h2>

      <div className="background-grid">
        <div className="jobs">
          <article>
            <h3>{t('qualiconsult.title')}</h3>
            <p className="job-place">{t('qualiconsult.company')}</p>
            <p className="job-period">{t('qualiconsult.period')}</p>
            <p>{t('qualiconsult.axis_management_desc')}</p>
            <p>{t('qualiconsult.axis_dev_desc')}</p>
          </article>
          <article>
            <h3>{t('oclock.title')}</h3>
            <p className="job-place">{t('oclock.company')}</p>
            <p className="job-period">{t('oclock.period')}</p>
            <p>{t('oclock.description')}</p>
          </article>
        </div>

        <dl className="skills">
          {SKILLS.map(([key, items]) => (
            <div key={key}>
              <dt>{t(`skills:categories.${key}`)}</dt>
              <dd>{items.map((item) => (item === 'CAPM' ? t('skills:capm') : item)).join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="hire">
        <div>
          <h3>{t('hire_title')}</h3>
          <p>{t('hire_body')}</p>
        </div>
        <button type="button" className="button-primary" onClick={onHire}>{t('hire_cta')}</button>
      </div>
    </section>
  );
};

export default Background;
