'use client';

import { motion } from 'framer-motion';
import styles from './coming-soon.module.css';

export default function Home() {
  return (
    <main className={styles.page}>
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <span className={styles.badge}>New Experience</span>
        <h1 className={styles.title}>Coming Soon</h1>
        <p className={styles.subtitle}>
          We&rsquo;re crafting an unforgettable concert experience. Stay tuned for
          the official launch.
        </p>
        <motion.div
          className={styles.glow}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        />
      </motion.div>
    </main>
  );
}
