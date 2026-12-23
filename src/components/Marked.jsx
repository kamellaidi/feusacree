// Affiche un texte en surlignant les passages entre **deux étoiles**.
const Marked = ({ children }) =>
  children.split('**').map((part, index) => (index % 2 ? <mark key={index}>{part}</mark> : part));

export default Marked;
