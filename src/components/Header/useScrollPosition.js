import { useEffect, useState } from 'react';

// Section visible sous la barre, et page défilée ou non. Relu à chaque défilement : les sections peuvent disparaître pendant le devis.
const useScrollPosition = (ids) => {
  const [position, setPosition] = useState({ current: null, scrolled: false });

  useEffect(() => {
    const read = () => {
      const line = window.innerHeight / 3;
      const current = ids.find((id) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return box && box.top <= line && box.bottom > line;
      }) ?? null;
      const scrolled = window.scrollY > 8;
      setPosition((old) => (old.current === current && old.scrolled === scrolled ? old : { current, scrolled }));
    };

    read();
    window.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', read);
    return () => {
      window.removeEventListener('scroll', read);
      window.removeEventListener('resize', read);
    };
  }, [ids]);

  return position;
};

export default useScrollPosition;
