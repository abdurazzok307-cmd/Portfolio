import { motion } from 'framer-motion';
import { fadeUp, stagger, viewportOnce } from '../lib/motion';

export function Reveal({ as = 'div', delay = 0, className, children, ...rest }) {
  const M = motion[as];
  return (
    <M
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={fadeUp}
      transition={{ delay }}
      className={className}
      {...rest}
    >
      {children}
    </M>
  );
}

export function RevealGroup({ as = 'div', step = 0.08, delay = 0, className, children, ...rest }) {
  const M = motion[as];
  return (
    <M
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={stagger(step, delay)}
      className={className}
      {...rest}
    >
      {children}
    </M>
  );
}

export function RevealItem({ as = 'div', className, children, ...rest }) {
  const M = motion[as];
  return (
    <M variants={fadeUp} className={className} {...rest}>
      {children}
    </M>
  );
}
