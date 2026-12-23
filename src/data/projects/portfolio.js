export const portfolioProject = {
  title: "Feu Sacré",
  description: "Portfolio React et portail de demande de devis interactif.",
  longDescription: "Portfolio construit de zéro, sans template ni UI library. La page d'accueil est un parcours de devis : quelques questions ciblées, une première lecture calculée à partir des réponses, puis l'envoi. La logique du devis est écrite en fonctions pures, testées à part de React.",
  githubUrl: "https://github.com/kamellaidi/feusacree",
  features: [
    {
      name: "Hooks personnalisés",
      interface: {
        description: "Passage d'une fonction à l'autre dans la fiche d'un projet."
      },
      code: {
        type: "snippet",
        language: "javascript",
        description: "useFeatureNavigation : navigation circulaire entre les features d'un projet avec useCallback pour éviter les re-renders.",
        snippet: `// src/hooks/useFeatureNavigation.js
import { useState, useCallback } from 'react';

export const useFeatureNavigation = (features) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = useCallback(() => {
    setCurrentIndex(prev =>
      prev === features.length - 1 ? 0 : prev + 1
    );
  }, [features.length]);

  const prev = useCallback(() => {
    setCurrentIndex(prev =>
      prev === 0 ? features.length - 1 : prev - 1
    );
  }, [features.length]);

  return { currentIndex, next, prev };
};`
      }
    },
    {
      name: "Modal & Zoom interactif",
      interface: {
        description: "Agrandissement des captures au clic ou avec les boutons."
      },
      code: {
        type: "snippet",
        language: "javascript",
        description: "useZoom : gestion du zoom interactif avec bornes min/max, step et reset via ZOOM_CONFIG.",
        snippet: `// src/hooks/useZoom.js
import { useState, useCallback } from 'react';
import { ZOOM_CONFIG } from '../constants/zoom';

export const useZoom = (initialZoom = ZOOM_CONFIG.DEFAULT) => {
  const [zoom, setZoom] = useState(initialZoom);

  const handleZoomIn = useCallback(() => {
    setZoom(prev => Math.min(prev + ZOOM_CONFIG.STEP, ZOOM_CONFIG.MAX));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom(prev => Math.max(prev - ZOOM_CONFIG.STEP, ZOOM_CONFIG.MIN));
  }, []);

  const resetZoom = useCallback(() => {
    setZoom(ZOOM_CONFIG.DEFAULT);
  }, []);

  return { zoom, setZoom, handleZoomIn, handleZoomOut, resetZoom };
};`
      }
    },
    {
      name: "Première lecture du devis",
      interface: {
        description: "À chaque réponse, la page met à jour l'ampleur du projet, les réalisations proches et les points à préciser."
      },
      code: {
        type: "snippet",
        language: "javascript",
        description: "toggleOption : dans une question à choix multiples, « rien » exclut les autres réponses, et inversement.",
        snippet: `// src/quote/flow.js
export const toggleOption = (current = [], option) => {
  if (current.includes(option)) return current.filter((o) => o !== option);
  if (option === EXCLUSIVE) return [option];
  return [...current.filter((o) => o !== EXCLUSIVE), option];
};`
      }
    }
  ],
  technologies: ["React.js", "Hooks Custom", "CSS3", "Vite", "JavaScript ES6+"]
};
