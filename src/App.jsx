import { HelmetProvider } from 'react-helmet-async';
import Seo from './components/SEO/SEO';
import Header from './components/Header/Header';
import Quote from './components/Quote/Quote';
import Cases from './components/Cases/Cases';
import Stories from './components/Stories/Stories';
import Demos from './components/Demos/Demos';
import Background from './components/Background/Background';
import Footer from './components/Footer/Footer';
import { useQuote } from './hooks/useQuote';

const App = () => {
  const quote = useQuote();

  return (
    <HelmetProvider>
      <Seo />
      <Header onHome={quote.goHome} />
      <main>
        <Quote quote={quote} />
        <Cases onRequest={quote.start} />
        <Demos onRequest={(id, need) => quote.start(need, { reference: id })} />
        <Stories />
        <Background onHire={() => quote.start({ need: 'hire' })} />
      </main>
      <Footer />
    </HelmetProvider>
  );
};

export default App;
