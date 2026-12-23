import { getQuestions, isAnswered } from './flow.js';

export const answerLabels = (t, question, value) =>
  [value].flat().map((option) => t(`questions.${question.id}.options.${option}`)).join(', ');

// Texte envoyé (et copiable). `t` est passé en français : c'est Kamel qui le lit.
export const buildSummary = (t, { answers, sentence, referenceTitle, contact = {} }) => {
  const lines = getQuestions(answers.need)
    .filter((q) => isAnswered(answers[q.id]))
    .map((q) => `${t(`questions.${q.id}.label`)} ${answerLabels(t, q, answers[q.id])}`);
  if (sentence) lines.push(`${t('summary.sentence')} : ${sentence}`);
  if (referenceTitle) lines.push(`${t('summary.reference')} : ${referenceTitle}`);
  if (contact.message?.trim()) lines.push('', contact.message.trim());
  return lines.join('\n');
};

export const buildSubject = (t, need) =>
  need === 'hire'
    ? t('summary.subject_hire')
    : t('summary.subject', { need: t(`questions.need.options.${need}`) });
