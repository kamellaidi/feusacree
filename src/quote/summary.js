import { getQuestions, isAnswered } from './flow.js';

export const answerLabels = (t, question, value) =>
  [value].flat().map((option) => t(`questions.${question.id}.options.${option}`)).join(', ');

export const formatEstimate = ({ low, high }, language) => {
  const money = new Intl.NumberFormat(language, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  return { low: money.format(low), high: money.format(high) };
};

// Texte envoyé (et copiable). `t` est passé en français : c'est Kamel qui le lit.
export const buildSummary = (t, { answers, sentence, referenceTitle, estimate, contact = {} }) => {
  const lines = getQuestions(answers.need)
    .filter((q) => isAnswered(answers[q.id]))
    .map((q) => `${t(`questions.${q.id}.label`)} ${answerLabels(t, q, answers[q.id])}`);
  if (sentence) lines.push(`${t('summary.sentence')} : ${sentence}`);
  if (referenceTitle) lines.push(`${t('summary.reference')} : ${referenceTitle}`);
  if (estimate) lines.push(`${t('summary.estimate')} : ${t('analysis.estimate', formatEstimate(estimate, 'fr'))}`);
  if (contact.message?.trim()) lines.push('', contact.message.trim());
  return lines.join('\n');
};

export const buildSubject = (t, need) =>
  need === 'hire'
    ? t('summary.subject_hire')
    : t('summary.subject', { need: t(`questions.need.options.${need}`) });
