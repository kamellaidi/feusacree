import { useTranslation } from 'react-i18next';
import { Pencil } from 'lucide-react';
import { isAnswered } from '../../quote/flow';
import { answerLabels } from '../../quote/summary';
import { getProject } from '../../data';

const Reading = ({ analysis, answers, sentence, questions, onEdit }) => {
  const { t } = useTranslation('quote');
  const { size, projects, tech, points, warnings } = analysis;

  return (
    <aside className="reading" aria-labelledby="reading-title">
      <h2 id="reading-title">{t('analysis.title')}</h2>
      {sentence && <p className="reading-sentence">{t('analysis.reading', { text: sentence })}</p>}

      <ul className="reading-answers">
        {questions.map((question, index) => {
          if (!isAnswered(answers[question.id])) return null;
          const label = answerLabels(t, question, answers[question.id]);
          return (
            <li key={question.id}>
              <button type="button" onClick={() => onEdit(index)} aria-label={t('analysis.edit', { label })}>
                <span>{label}</span>
                <Pencil size={14} aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>

      <div role="status">
        {size && <p className="reading-size">{t(`analysis.size.${size}`)}</p>}
        {warnings.map((warning) => (
          <p key={warning} className="reading-warning">{t(`analysis.warnings.${warning}`)}</p>
        ))}
      </div>

      <dl>
        {projects.length > 0 && (
          <div>
            <dt>{t('analysis.projects')}</dt>
            <dd>{projects.map((id) => getProject(id).title).join(', ')}</dd>
          </div>
        )}
        {tech.length > 0 && (
          <div>
            <dt>{t('analysis.tech')}</dt>
            <dd>{tech.join(', ')}</dd>
          </div>
        )}
        {points.length > 0 && (
          <div>
            <dt>{t('analysis.points_title')}</dt>
            {points.map((point) => <dd key={point}>{t(`analysis.points.${point}`)}</dd>)}
          </div>
        )}
      </dl>
      {size && <p className="reading-note">{t('analysis.size_note')}</p>}
    </aside>
  );
};

export default Reading;
