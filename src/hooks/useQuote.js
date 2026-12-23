import { useCallback, useEffect, useState } from 'react';
import { NEEDS, getQuestions, isAnswered, toggleOption } from '../quote/flow';

const STORAGE_KEY = 'quote-draft';
const EMPTY = { answers: {}, step: 0, reference: null, sentence: '', returnTo: null, sent: false };

// Première étape sans réponse, après la question du besoin.
const firstOpenStep = (answers) => {
  const questions = getQuestions(answers.need);
  const index = questions.findIndex((q) => !isAnswered(answers[q.id]));
  return index === -1 ? questions.length : index;
};

const begin = (answers, extra = {}) => ({ ...EMPTY, ...extra, answers, step: firstOpenStep(answers) });

const loadInitial = () => {
  // Lien direct vers un besoin, par exemple /?besoin=site
  const need = new URLSearchParams(window.location.search).get('besoin');
  if (need && NEEDS.includes(need)) return begin({ need });
  try {
    const draft = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
    if (NEEDS.includes(draft?.answers?.need)) return { ...EMPTY, ...draft };
  } catch {
    // Stockage indisponible ou brouillon illisible : on repart de zéro.
  }
  return EMPTY;
};

export const useQuote = () => {
  const [state, setState] = useState(loadInitial);

  useEffect(() => {
    try {
      if (state.sent || !state.answers.need) sessionStorage.removeItem(STORAGE_KEY);
      else sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Navigation privée stricte : la demande fonctionne sans brouillon.
    }
  }, [state]);

  const start = useCallback((answers, extra) => setState(begin(answers, extra)), []);
  const restart = useCallback(() => setState(EMPTY), []);
  const markSent = useCallback(() => setState((s) => ({ ...s, sent: true })), []);

  const choose = useCallback((question, option) => setState((s) => {
    if (question.multi) {
      return { ...s, answers: { ...s.answers, [question.id]: toggleOption(s.answers[question.id], option) } };
    }
    if (question.id === 'need' && option !== s.answers.need) {
      // Le besoin change : seules les réponses communes restent valables.
      const { deadline, budget } = s.answers;
      return { ...s, answers: { need: option, deadline, budget }, step: 1, returnTo: null };
    }
    return {
      ...s,
      answers: { ...s.answers, [question.id]: option },
      step: s.returnTo ?? s.step + 1,
      returnTo: null,
    };
  }), []);

  const next = useCallback(() => setState((s) => ({ ...s, step: s.returnTo ?? s.step + 1, returnTo: null })), []);
  const back = useCallback(() => setState((s) => ({ ...s, step: Math.max(0, s.step - 1), returnTo: null })), []);
  const edit = useCallback((step) => setState((s) => ({ ...s, step, returnTo: s.returnTo ?? s.step })), []);
  const finish = useCallback(() => setState((s) => ({
    ...s, step: getQuestions(s.answers.need).length, returnTo: null,
  })), []);

  return { ...state, start, restart, markSent, choose, next, back, edit, finish };
};
