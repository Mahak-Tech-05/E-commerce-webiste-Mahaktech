'use client';

import { motion } from 'framer-motion';

export function ServiceCard({ title, text }: { title: string; text: string }) {
  return (
    <motion.article
      whileHover={{ rotateX: -6, rotateY: 8, y: -8 }}
      transition={{ type: 'spring', stiffness: 230, damping: 20 }}
      className="glass-card min-h-52 p-6 [transform-style:preserve-3d]"
    >
      <h3 className="text-xl font-semibold text-glow">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-white/80">{text}</p>
    </motion.article>
  );
}
