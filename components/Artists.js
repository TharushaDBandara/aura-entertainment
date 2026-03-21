'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import styles from './Artists.module.css';

const artists = [
    {
        id: 1,
        name: 'IMAN',
        title: 'The Rising Star',
        description: 'A dynamic performer bringing fresh energy and captivating vocals to the Sri Lankan music scene.',
        image: '/artists/Iman.png',
    },
    {
        id: 2,
        name: 'UVINDU',
        title: 'The Melodic Voice',
        description: 'Known for his soulful interpretations and ability to connect with audiences through powerful performances.',
        image: '/artists/Uvindu.png',
    },
    {
        id: 3,
        name: 'MIHIRAN',
        title: 'The Showstopper',
        description: 'A charismatic artist who commands the stage with incredible presence and unforgettable musical moments.',
        image: '/artists/Mihiran.png',
    },
    {
        id: 4,
        name: 'DHYAN',
        title: 'The Versatile Performer',
        description: 'Blending contemporary sounds with traditional influences to create a unique musical experience.',
        image: '/artists/Dhyan.png',
    },
    {
        id: 5,
        name: 'DILU',
        title: 'The Crowd Favorite',
        description: 'An energetic artist whose performances create an electric atmosphere that resonates with every audience.',
        image: '/artists/Dilu.png',
    },
];

export default function Artists() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" },
        },
    };

    return (
        <section id="artists" className={styles.artists} ref={ref}>
            <div className={styles.container} suppressHydrationWarning>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className={styles.sectionLabel}>
                        <span className={styles.labelLine}></span>
                        <span>Performing Artists</span>
                        <span className={styles.labelLine}></span>
                    </div>
                    <h2 className={styles.title}>
                        Five Stars, <span className={styles.goldText}>One Stage</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Experience an electrifying evening with Sri Lanka&apos;s most talented young artists
                    </p>
                </motion.div>

                {/* Artists Grid */}
                <motion.div
                    className={styles.artistsGrid}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    {artists.map((artist) => (
                        <motion.div key={artist.id} className={styles.artistCard} variants={cardVariants}>
                            <div className={styles.imageContainer}>
                                {artist.image ? (
                                    <Image
                                        src={artist.image}
                                        alt={artist.name}
                                        fill
                                        style={{ 
                                            objectFit: 'cover', 
                                            objectPosition: 'top center',
                                            filter: 'saturate(0.5) contrast(1.1) brightness(0.9)', 
                                            mixBlendMode: 'luminosity' 
                                        }}
                                    />
                                ) : (
                                    <div className={styles.placeholderImage}>
                                        <span className={styles.placeholderText}>{artist.name.charAt(0)}</span>
                                    </div>
                                )}
                                <div className={styles.imageOverlay}></div>
                            </div>
                            <div className={styles.cardContent}>
                                <span className={styles.artistTitle}>{artist.title}</span>
                                <h3 className={styles.artistName}>{artist.name}</h3>
                                <p className={styles.artistBio}>{artist.description}</p>
                            </div>
                            <div className={styles.cardGlow}></div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
