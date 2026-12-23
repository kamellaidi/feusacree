import { lazy, Suspense, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { projects } from '../../data';
import './projects.css';

const ProjectModal = lazy(() => import('../Modal/Modal'));

const FEATURED = ['locstore', 'dubaihome', 'recipeskamel'];
const IMAGE_FEATURE = { locstore: 1 };

const Projects = ({ onRequest }) => {
  const { t } = useTranslation('projects');
  const [selected, setSelected] = useState(null);

  const renderText = (project, detailsKey) => (
    <div className="project-text">
      <h3>{project.title}</h3>
      <p>{t(`items.${project.id}`)}</p>
      <p className="project-tech">{project.technologies.slice(0, 5).join(', ')}</p>
      <div className="project-actions">
        <button type="button" className="text-link" onClick={() => onRequest(project)} aria-label={`${t('similar')}, ${project.title}`}>
          {t('similar')}
        </button>
        <button type="button" className="text-link" onClick={() => setSelected(project)} aria-label={`${t(detailsKey)}, ${project.title}`}>
          {t(detailsKey)}
        </button>
      </div>
    </div>
  );

  return (
    <section id="projets" className="projects">
      <div className="projects-inner">
        <h2>{t('title')}</h2>

        <div className="featured">
          {projects.filter((p) => FEATURED.includes(p.id)).map((project) => (
            <article key={project.id}>
              <img
                src={project.features[IMAGE_FEATURE[project.id] ?? 0].interface.image}
                alt={t('screenshot', { name: project.title })}
                width="1500"
                height="820"
                loading="lazy"
              />
              {renderText(project, 'details')}
            </article>
          ))}
        </div>

        <div className="project-list">
          {projects.filter((p) => !FEATURED.includes(p.id)).map((project) => (
            <article key={project.id}>{renderText(project, 'code')}</article>
          ))}
        </div>
      </div>

      {selected && (
        <Suspense fallback={null}>
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        </Suspense>
      )}
    </section>
  );
};

export default Projects;
