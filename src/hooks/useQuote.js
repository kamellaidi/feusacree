import { useCallback, useEffect, useRef, useState } from 'react';
import { NEEDS, getQuestions, isAnswered, toggleOption } from '../quote/flow';

const STORAGE_KEY = 'quote-draft';
// `home` : l'accueil est affiché. Les réponses déjà données restent en mémoire.
const EMPTY = { answers: {}, step: 0, home: true, reference: null, sentence: '', returnTo: null, sent: false };

// Première étape sans réponse, après la question du besoin.
const firstOpenStep = (answers) => {
  const questions = getQuestions(answers.need);
  const index = questions.findIndex((q) => !isAnswered(answers[q.id]));
  return index === -1 ? questions.length : index;
};

const begin = (answers, extra = {}) => ({ ...EMPTY, ...extra, home: false, answers, step: firstOpenStep(answers) });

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

// Position dans le parcours, telle que l'historique du navigateur la retient.
const toPosition = ({ home, step, sent }) => ({ home, step, sent });

const goTo = (state, position) => {
  // Une demande envoyée ou effacée ne se rouvre pas avec le bouton Précédent.
  if (state.sent || !state.answers.need) return EMPTY;
  if (position.home || position.sent) return { ...state, home: true, step: 0, returnTo: null };
  const last = getQuestions(state.answers.need).length;
  return { ...state, home: false, step: Math.min(position.step, last), returnTo: null };
};

export const useQuote = () => {
  const [state, setState] = useState(loadInitial);
  const lastPosition = useRef(null);

  useEffect(() => {
    try {
      if (state.sent || !state.answers.need) sessionStorage.removeItem(STORAGE_KEY);
      else sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Navigation privée stricte : la demande fonctionne sans brouillon.
    }
  }, [state]);

  // Chaque étape est une entrée d'historique : Précédent et Suivant suivent le devis.
  useEffect(() => {
    const position = toPosition(state);
    const key = JSON.stringify(position);
    if (key === lastPosition.current) return;
    const isFirst = lastPosition.current === null;
    lastPosition.current = key;
    if (isFirst) {
      window.history.replaceState({ quote: position }, '');
    } else {
      window.history.pushState({ quote: position }, '', window.location.pathname + window.location.search);
    }
  }, [state]);

  const current = useRef(state);
  current.current = state;

  useEffect(() => {
    const handlePop = (event) => {
      // Une ancre (#demos) crée une entrée sans position : on lui donne l'actuelle.
      if (!event.state?.quote) {
        window.history.replaceState({ quote: toPosition(current.current) }, '');
        return;
      }
      const next = goTo(current.current, event.state.quote);
      const position = toPosition(next);
      lastPosition.current = JSON.stringify(position);
      window.history.replaceState({ quote: position }, '');
      setState(next);
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  const start = useCallback((answers, extra) => setState(begin(answers, extra)), []);
  const restart = useCallback(() => setState(EMPTY), []);
  const markSent = useCallback(() => setState((s) => ({ ...s, sent: true })), []);
  const goHome = useCallback(() => setState((s) => (s.sent ? EMPTY : { ...s, home: true, step: 0, returnTo: null })), []);
  const resume = useCallback(() => setState((s) => ({ ...s, home: false, step: firstOpenStep(s.answers) })), []);

  const choose = useCallback((question, option) => setState((s) => {
    if (question.multi) {
      return { ...s, answers: { ...s.answers, [question.id]: toggleOption(s.answers[question.id], option) } };
    }
    if (question.id === 'need' && option !== s.answers.need) {
      // Le besoin change : seules les réponses communes restent valables.
      const { deadline, budget } = s.answers;
      return { ...s, home: false, answers: { need: option, deadline, budget }, step: 1, returnTo: null };
    }
    return {
      ...s,
      home: false,
      answers: { ...s.answers, [question.id]: option },
      step: s.returnTo ?? s.step + 1,
      returnTo: null,
    };
  }), []);

  const next = useCallback(() => setState((s) => ({ ...s, step: s.returnTo ?? s.step + 1, returnTo: null })), []);
  const back = useCallback(() => setState((s) => (
    s.step <= 1 ? { ...s, home: true, step: 0, returnTo: null } : { ...s, step: s.step - 1, returnTo: null }
  )), []);
  const edit = useCallback((step) => setState((s) => (
    step === 0 ? { ...s, home: true, step: 0, returnTo: null } : { ...s, step, returnTo: s.returnTo ?? s.step }
  )), []);
  const finish = useCallback(() => setState((s) => ({
    ...s, step: getQuestions(s.answers.need).length, returnTo: null,
  })), []);

  return { ...state, start, restart, markSent, goHome, resume, choose, next, back, edit, finish };
};
