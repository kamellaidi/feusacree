import { HelmetProvider } from 'react-helmet-async';
import Seo from './components/SEO/SEO';
import Header from './components/Header/Header';
import Quote from './components/Quote/Quote';
import Projects from './components/Projects/Projects';
import Background from './components/Background/Background';
import Footer from './components/Footer/Footer';
import { useQuote } from './hooks/useQuote';

const App = () => {
  const quote = useQuote();

  return (
    <HelmetProvider>
      <Seo />
      <Header />
      <main>
        <Quote quote={quote} />
        <Projects onRequest={(project) => quote.start(project.need, { reference: project.id })} />
        <Background onHire={() => quote.start({ need: 'hire' })} />
      </main>
      <Footer />
    </HelmetProvider>
  );
};

export default App;
