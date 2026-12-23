import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { analyze, getProgress, getQuestions, readSentence } from '../../quote/flow';
import AssistantDemo from '../Demos/AssistantDemo';
import Marked from '../Marked';
import Fire from '../Fire/Fire';
import Question from './Question';
import ContactStep from './ContactStep';
import Reading from './Reading';
import Sent from './Sent';
import './quote.css';

const Quote = ({ quote }) => {
  const { t } = useTranslation('quote');
  const { answers, step, home, sent, reference, sentence } = quote;
  const [recipient, setRecipient] = useState(null);
  const headingRef = useRef(null);
  const mounted = useRef(false);

  const questions = getQuestions(answers.need);
  const question = questions[step];
  const started = !home;

  // Chaque nouvelle étape reçoit le focus : clavier et lecteur d'écran suivent.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.scrollIntoView({ block: 'nearest' });
  }, [step, sent, started, reference]);

  const handleSentence = (event) => {
    event.preventDefault();
    const text = new FormData(event.currentTarget).get('sentence').trim();
    if (text) quote.start(readSentence(text), { sentence: text });
  };

  const renderStep = () => {
    if (sent) return <Sent headingRef={headingRef} quote={quote} contact={recipient} />;
    if (!question) {
      return (
        <ContactStep
          headingRef={headingRef}
          quote={quote}
          onSent={(contact) => {
            setRecipient(contact);
            quote.markSent();
          }}
        />
      );
    }
    return (
      <Question
        key={question.id}
        headingRef={headingRef}
        question={question}
        value={answers[question.id]}
        position={started ? { current: step + 1, total: questions.length } : null}
        onChoose={(option) => quote.choose(question, option)}
        onNext={quote.next}
        onBack={started ? quote.back : null}
        onFinish={quote.finish}
      />
    );
  };

  return (
    <section id="devis" className={`quote ${started ? 'is-started' : ''}`}>
      <div className="quote-main">
        <h1>{t('title')}</h1>
        {!started && <p className="quote-intro"><Marked>{t('intro')}</Marked></p>}

        {!started && answers.need && (
          <button type="button" className="button-primary quote-resume" onClick={quote.resume}>{t('resume')}</button>
        )}

        {renderStep()}

        {!started && (
          <>
            <form className="sentence" onSubmit={handleSentence}>
              <label htmlFor="sentence">{t('write.label')}</label>
              <div className="sentence-row">
                <input id="sentence" name="sentence" type="text" maxLength={300} placeholder={t('write.placeholder')} required />
                <button type="submit" className="button-secondary">{t('write.submit')}</button>
              </div>
            </form>
            <div className="quote-links">
              <a className="text-link" href="#demos">{t('see_projects')}</a>
              <button type="button" className="text-link" onClick={() => quote.start({ need: 'hire' })}>{t('hiring')}</button>
            </div>
          </>
        )}
      </div>

      {!started && <AssistantDemo />}

      {started && !sent && (
        <Reading
          analysis={analyze(answers, reference)}
          answers={answers}
          sentence={sentence}
          questions={questions}
          onEdit={quote.edit}
        />
      )}

      <Fire heat={sent ? 1.7 : getProgress(answers)} />
    </section>
  );
};

export default Quote;
