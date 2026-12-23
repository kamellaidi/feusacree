import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import ProjectModalContent from './ProjectModalContent/ProjectModalContent';
import './modal.css';

// <dialog> natif : Échap, focus retenu et focus rendu au bouton d'origine.
const Modal = ({ project, onClose }) => {
  const { t } = useTranslation();
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // On ferme le <dialog> avant de démonter : c'est lui qui rend le focus.
  const close = () => ref.current.close();

  // Un clic sur le voile (hors du panneau) atteint le <dialog> lui-même.
  const closeOnBackdrop = (event) => {
    if (event.target === ref.current) close();
  };

  return (
    <dialog ref={ref} className="modal" aria-labelledby="modal-title" onClose={onClose} onClick={closeOnBackdrop}>
      <div className="modal-panel">
        <div className="modal-header">
          <h2 id="modal-title">{project.title}</h2>
          <button type="button" className="icon-button" onClick={close} aria-label={t('modal.close')}>
            <X size={24} aria-hidden="true" />
          </button>
        </div>
        <ProjectModalContent project={project} />
      </div>
    </dialog>
  );
};

export default Modal;
