import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import ViewToggle from './components/ViewToggle';
import ZoomableImage from './components/ZoomableImage';
import CodeBlock from './components/CodeBlock';
import FeatureNavigation from './components/FeatureNavigation';
import { useZoom } from '../../../hooks/useZoom';
import { useFeatureNavigation } from '../../../hooks/useFeatureNavigation';
import './projectmodalcontent.css';

const ProjectModalContent = ({ project }) => {
  const { t, i18n } = useTranslation();
  const { zoom, setZoom, handleZoomIn, handleZoomOut, resetZoom } = useZoom();
  const { currentIndex, next, prev } = useFeatureNavigation(project.features);
  const [wantsCode, setWantsCode] = useState(false);

  const feature = project.features[currentIndex];
  const hasImage = Boolean(feature.interface.image);
  const showCode = wantsCode || !hasImage;
  const isFrench = i18n.resolvedLanguage === 'fr';

  const change = (action) => () => {
    resetZoom();
    action();
  };

  return (
    <div className="project-modal-content">
      <p>{t(`projects:items.${project.id}`)}</p>
      {project.githubUrl && (
        <a className="text-link" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
          {t('modal.github_cta')}
        </a>
      )}

      <div className="feature-header">
        <h3 lang="fr">{feature.name}</h3>
        <FeatureNavigation
          current={currentIndex + 1}
          total={project.features.length}
          onPrev={change(prev)}
          onNext={change(next)}
        />
      </div>
      <p lang="fr">{showCode && hasImage ? feature.code.description : feature.interface.description}</p>

      {hasImage && <ViewToggle isShowingCode={showCode} onToggle={(value) => change(() => setWantsCode(value))()} />}

      {showCode ? (
        <>
          {!hasImage && <p lang="fr">{feature.code.description}</p>}
          <CodeBlock snippet={feature.code.snippet} language={feature.code.language} />
        </>
      ) : (
        <ZoomableImage
          image={feature.interface.image}
          zoom={zoom}
          onZoom={setZoom}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          alt={`${project.title}, ${feature.name}`}
        />
      )}

      {/* Les textes détaillés n'existent qu'en français */}
      {isFrench && <p>{project.longDescription}</p>}
      <p className="project-modal-tech">{project.technologies.join(', ')}</p>
    </div>
  );
};

export default ProjectModalContent;
