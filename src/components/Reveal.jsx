import { motion, useReducedMotion } from 'motion/react';

export const EASE_OUT = [0.23, 1, 0.32, 1];
export const EASE_IN_OUT = [0.77, 0, 0.175, 1];
export const EASE_DRAWER = [0.32, 0.72, 0, 1];
export const SPRING_TAB = { type: 'spring', duration: 0.4, bounce: 0.12 };

export default function Reveal({ children, delay = 0, y = 14, className = '', as = 'div' }) {
  const reduced = useReducedMotion();
  const Component = motion[as] || motion.div;

  return (
    <Component
      className={className}
      initial={
        reduced
          ? { opacity: 0 }
          : { opacity: 0, transform: `translateY(${y}px)` }
      }
      whileInView={
        reduced
          ? { opacity: 1 }
          : { opacity: 1, transform: 'translateY(0px)' }
      }
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: reduced ? 0.2 : 0.48,
        delay: reduced ? 0 : delay,
        ease: EASE_OUT,
      }}
    >
      {children}
    </Component>
  );
}
