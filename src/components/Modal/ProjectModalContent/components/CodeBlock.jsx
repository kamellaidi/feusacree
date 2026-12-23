const CodeBlock = ({ snippet, language }) => (
  // tabIndex : une zone défilante doit pouvoir être parcourue au clavier
  <pre className="code-block" tabIndex={0} role="region" aria-label={`Code ${language ?? ''}`.trim()}>
    <code>{snippet}</code>
  </pre>
);

export default CodeBlock;
