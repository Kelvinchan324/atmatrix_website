// hooks/useScrollToTop.js
import { useEffect } from 'react';

const useScrollToTop = () => {
  useEffect(() => {
    // Scroll to top on initial load
    window.scrollTo(0, 0);

    const handleClick = (event) => {
      const link = event.target.closest('a');
      if (link && link.getAttribute('href')?.startsWith('/')) {
        // Internal navigation - scroll to top
        setTimeout(() => {
          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          });
        }, 100);
      }
    };

    document.addEventListener('click', handleClick);
    
    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, []);
};

export default useScrollToTop;