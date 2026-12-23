import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BACKUP, DELAYS, TASKS, buildQuery, getWaiting } from '../../demos/logic';

const FormTask = ({ t }) => {
  const [toFix, setToFix] = useState(true);

  return (
    <>
      <pre><code>{t('assistant.form.rule')}</code></pre>
      <label className="tool-check">
        <input type="checkbox" checked={toFix} onChange={() => setToFix(!toFix)} />
        {t('assistant.form.state')}
      </label>
      <p className="tool-result" role="status">{t(toFix ? 'assistant.form.shown' : 'assistant.form.hidden')}</p>
    </>
  );
};

const SqlTask = ({ t }) => {
  const [days, setDays] = useState(DELAYS[0]);

  return (
    <>
      <div className="tool-choice" role="group" aria-label={t('assistant.sql.choose')}>
        {DELAYS.map((d) => (
          <button key={d} type="button" aria-pressed={d === days} onClick={() => setDays(d)}>{t('assistant.sql.days', { count: d })}</button>
        ))}
      </div>
      <pre><code>{buildQuery(days)}</code></pre>
      <div className="tool-result" role="status">
        <p>{t('assistant.sql.found', { count: getWaiting(days).length })}</p>
        <ul>
          {getWaiting(days).map((file) => (
            <li key={file.id}><span>{file.id}</span><span>{t('assistant.sql.days', { count: file.days })}</span></li>
          ))}
        </ul>
      </div>
    </>
  );
};

const BackupTask = ({ t }) => {
  const [read, setRead] = useState(false);

  return (
    <>
      <pre><code>{BACKUP.file}</code></pre>
      <button type="button" className="tool-action" onClick={() => setRead(!read)}>
        {t(read ? 'assistant.backup.again' : 'assistant.backup.read')}
      </button>
      <div className="tool-result" role="status">
        <p>{t(read ? 'assistant.backup.found' : 'assistant.backup.waiting', { count: BACKUP.records.length })}</p>
        {read && (
          <ul>
            {BACKUP.records.map((record) => (
              <li key={record.id}><span>{record.id}</span><span>{t('assistant.backup.photos', { count: record.photos })}</span></li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
};

const VIEWS = { form: FormTask, sql: SqlTask, backup: BackupTask };

const AssistantDemo = () => {
  const { t } = useTranslation('demos');
  const [task, setTask] = useState('sql');
  const View = VIEWS[task];

  return (
    <div className="demo demo-assistant">
      <div className="tool-choice" role="group" aria-label={t('assistant.choose')}>
        {TASKS.map((id) => (
          <button key={id} type="button" aria-pressed={id === task} onClick={() => setTask(id)}>{t(`assistant.${id}.tab`)}</button>
        ))}
      </div>
      <p className="tool-request">{t(`assistant.${task}.request`)}</p>
      <View t={t} />
    </div>
  );
};

export default AssistantDemo;
