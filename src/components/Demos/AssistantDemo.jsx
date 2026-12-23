import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DUMP, EXPORT, FORM_JSON, TAGS, TASKS, buildSpec, cleanRows, countValues, rebuildSheet } from '../../demos/logic';

// Avant / après : un bouton lance le traitement, puis permet de revenir au fichier brut.
const Step = ({ t, task, done, onToggle }) => (
  <button type="button" className={`tool-action ${done ? 'is-back' : ''}`} onClick={onToggle}>
    {t(done ? 'assistant.back' : `assistant.${task}.action`)}
  </button>
);

const DumpTask = ({ t }) => {
  const [done, setDone] = useState(false);

  return (
    <>
      <Step t={t} task="dump" done={done} onToggle={() => setDone(!done)} />
      <div className="tool-output" role="status">
        {done ? (
          <>
            <p className="tool-title">{t('assistant.dump.sheet')}</p>
            <ul>
              {rebuildSheet(DUMP).map(({ label, value, photos }) => (
                <li key={label}>
                  <span>{t(`sheet.points.${label}`)}</span>
                  <span className={`tool-badge is-${value}`}>{t(`sheet.${value}`)}</span>
                  <span className="tool-photos">{t('assistant.dump.photos', { count: photos })}</span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <pre><code>{DUMP}</code></pre>
        )}
      </div>
    </>
  );
};

const TagsTask = ({ t }) => {
  const [kind, setKind] = useState('text');

  return (
    <>
      <div className="tool-choice" role="group" aria-label={t('assistant.tags.choose')}>
        {Object.keys(TAGS).map((k) => (
          <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)}>{t(`assistant.tags.${k}.name`)}</button>
        ))}
      </div>
      <div className="tool-output" role="status">
        <pre><code>{TAGS[kind]}</code></pre>
        <p className="tool-title">{t('assistant.tags.preview')}</p>
        <p>{t(`assistant.tags.${kind}.result`)}</p>
      </div>
    </>
  );
};

const SpecTask = ({ t }) => {
  const [done, setDone] = useState(false);

  return (
    <>
      <Step t={t} task="spec" done={done} onToggle={() => setDone(!done)} />
      <div className="tool-output" role="status">
        {done ? (
          <table>
            <thead>
              <tr>{['field', 'type', 'required'].map((c) => <th key={c} scope="col">{t(`assistant.spec.columns.${c}`)}</th>)}</tr>
            </thead>
            <tbody>
              {buildSpec(FORM_JSON).map(({ name, type, required }) => (
                <tr key={name}>
                  <td>{t(`assistant.spec.fields.${name}`)}</td>
                  <td>{t(`assistant.spec.types.${type}`)}</td>
                  <td>{t(required ? 'assistant.spec.yes' : 'assistant.spec.no')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <pre><code>{FORM_JSON}</code></pre>
        )}
      </div>
    </>
  );
};

const StatsTask = ({ t }) => {
  const [done, setDone] = useState(false);
  const rows = done ? cleanRows(EXPORT) : EXPORT;
  const counts = countValues(rows);
  const max = Math.max(...counts.map(([, count]) => count));

  return (
    <>
      <Step t={t} task="stats" done={done} onToggle={() => setDone(!done)} />
      <div className="tool-output" role="status">
        <p className="tool-title">
          {done ? t('assistant.stats.clean', { count: EXPORT.length - rows.length }) : t('assistant.stats.raw', { count: rows.length })}
        </p>
        <dl className="bars">
          {counts.map(([value, count]) => (
            <div key={value}>
              <dt>{done ? t(`assistant.stats.values.${value}`) : `« ${value} »`}</dt>
              <dd><span className="bar" style={{ width: `${(count / max) * 100}%` }} />{count}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
};

const VIEWS = { dump: DumpTask, tags: TagsTask, spec: SpecTask, stats: StatsTask };

const AssistantDemo = () => {
  const { t } = useTranslation('demos');
  const [task, setTask] = useState(TASKS[0]);
  const View = VIEWS[task];

  return (
    <div className="demo demo-assistant">
      <div className="tool-tabs" role="group" aria-label={t('assistant.choose')}>
        {TASKS.map((id) => (
          <button key={id} type="button" aria-pressed={id === task} onClick={() => setTask(id)}>{t(`assistant.${id}.tab`)}</button>
        ))}
      </div>
      <div className="tool-body">
        <p className="tool-request">{t(`assistant.${task}.request`)}</p>
        <View t={t} />
      </div>
    </div>
  );
};

export default AssistantDemo;
