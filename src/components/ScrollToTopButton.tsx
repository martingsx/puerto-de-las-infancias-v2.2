import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 240);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleScrollTop}
          aria-label="Volver arriba"
          title="Subir al inicio"
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.75, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.75, y: 16 }}
          transition={{ type: 'spring', stiffness: 380, damping: 24 }}
          className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-puerto-magenta hover:bg-puerto-purple text-white border-2 border-white shadow-[0_6px_20px_rgba(218,15,132,0.45)] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-puerto-yellow"
        >
          <ArrowUp className="w-5 h-5" strokeWidth={2.6} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
