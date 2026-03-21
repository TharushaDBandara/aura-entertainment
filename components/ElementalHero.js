'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './ElementalHero.module.css';

export default function ElementalHero() {
    return (
        <section id="home" className={styles.hero}>
            <div className={styles.container}>
                <div className={styles.heroGrid}>
                    {/* Left Column: Information */}
                    <motion.div
                        className={styles.leftColumn}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        {/* Aura Presents */}
                        <div className={styles.presenterText}>
                            - AURA ENTERTAINMENT PRESENTS -
                        </div>

                        {/* Titles */}
                        <div className={styles.titleWrapper}>
                            <h2 className={styles.sinhalaTitle}>මේඝ වර්ෂා</h2>
                            <h1 className={styles.englishTitle}>MEGHA VARSHA</h1>
                        </div>

                        {/* Info Boxes */}
                        <div className={styles.infoBoxes}>
                            <div className={styles.infoBox}>
                                <div className={styles.infoIcon}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><path d="M8 14h.01" /><path d="M12 14h.01" /><path d="M16 14h.01" /><path d="M8 18h.01" /><path d="M12 18h.01" /><path d="M16 18h.01" /></svg>
                                </div>
                                <div className={styles.infoContent}>
                                    <span className={styles.infoLabel}>Date</span>
                                    <span className={styles.infoValue}>20th March 2026</span>
                                </div>
                            </div>

                            <div className={styles.infoBox}>
                                <div className={styles.infoIcon}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                </div>
                                <div className={styles.infoContent}>
                                    <span className={styles.infoLabel}>Venue</span>
                                    <span className={styles.infoValue}>Sri Palee College Auditorium, Horana</span>
                                </div>
                            </div>

                            <div className={styles.infoBox}>
                                <div className={styles.infoIcon}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                </div>
                                <div className={styles.infoContent}>
                                    <span className={styles.infoLabel}>Time</span>
                                    <span className={styles.infoValue}>07:00 PM</span>
                                </div>
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className={styles.actionButtons}>
                            <a href="#experiences" className={styles.btnExplore}>
                                EXPLORE EXPERIENCES <span className={styles.arrow}>→</span>
                            </a>
                            <a href="https://events.pickme.lk/app/305" target="_blank" rel="noopener noreferrer" className={styles.btnTickets}>
                                Buy your Tickets
                            </a>
                        </div>
                    </motion.div>

                    {/* Right Column: Visuals */}
                    <motion.div
                        className={styles.rightColumn}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <div className={styles.visualWrapper}>
                            <Image
                                src="/megha-varsha-logo.svg"
                                alt="Megha Varsha 3D Logo"
                                width={600}
                                height={600}
                                className={styles.mainLogo}
                                priority
                            />

                            <div className={styles.liveBadgeWrapper}>
                                <div className={styles.liveBadge}>
                                    Live In Concert
                                </div>
                                <p className={styles.feelingText}>
                                    Not Just a Concert, It's a feeling
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
