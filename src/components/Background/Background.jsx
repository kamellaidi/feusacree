import { useTranslation } from 'react-i18next';
import './background.css';

const JOBS = ['qualiconsult', 'sales', 'oclock'];
const SKILLS = ['project', 'build', 'connect', 'ai'];

const Background = ({ onHire }) => {
  const { t } = useTranslation('experience');

  return (
    <section id="parcours" className="background">
      <h2>{t('title')}</h2>

      <div className="background-grid">
        <div className="jobs">
          {JOBS.map((job) => (
            <article key={job}>
              <h3>{t(`${job}.title`)}</h3>
              <p className="job-place">{t(`${job}.company`)}</p>
              <p className="job-period">{t(`${job}.period`)}</p>
              <p>{t(`${job}.description`)}</p>
            </article>
          ))}
        </div>

        <dl className="skills">
          {SKILLS.map((key) => (
            <div key={key}>
              <dt>{t(`skills:categories.${key}`)}</dt>
              <dd>{t(`skills:items.${key}`)}</dd>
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
