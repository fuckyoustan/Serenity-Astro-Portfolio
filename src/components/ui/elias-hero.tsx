import * as React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Send } from 'lucide-react';

export interface EliasHeroProject {
    title: string;
    href: string;
    summary: string;
}

export interface EliasHeroSocial {
    name: string;
    href: string;
    icon: 'github' | 'telegram';
}

export interface EliasHeroProps {
    name: string;
    handle: string;
    profession: string;
    about: string;
    portraitSrc: string;
    portraitAlt: string;
    yearsMaintaining: number;
    moduleCount: number;
    featuredProject: EliasHeroProject;
    socials: EliasHeroSocial[];
    workHref: string;
    contactHref: string;
}

const socialIcons = {
    github: GitHubMark,
    telegram: Send,
} as const;

const entrance = { opacity: 0, y: 18 };
const visible = { opacity: 1, y: 0 };
const enterTransition = (delay: number, duration = 0.5) => ({ duration, delay, ease: [0.2, 0, 0, 1] as const });

function GitHubMark(props: { 'aria-hidden'?: boolean | 'true' | 'false'; size?: number }) {
    return (
        <svg
            aria-hidden={props['aria-hidden']}
            width={props.size ?? 24}
            height={props.size ?? 24}
            viewBox="0 0 24 24"
            fill="currentColor"
        >
            <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.64-1.24-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.68 2.03 3.2 1.43.1-.73.39-1.22.7-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.05-1.15 3.05-1.15.61 1.55.23 2.69.11 2.98.72.78 1.16 1.78 1.16 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
    );
}

export function EliasHero({
    name,
    handle,
    profession,
    about,
    portraitSrc,
    portraitAlt,
    yearsMaintaining,
    moduleCount,
    featuredProject,
    socials,
    workHref,
    contactHref,
}: EliasHeroProps) {
    const reduceMotion = useReducedMotion();
    const initial = reduceMotion ? false : entrance;
    const transition = (delay: number, duration = 0.5) => (reduceMotion ? { duration: 0 } : enterTransition(delay, duration));

    return (
        <section className="hero-editorial container" aria-labelledby="hero-title">
            <div className="hero-editorial-copy">
                <motion.p className="hero-kicker" initial={initial} animate={visible} transition={transition(0.05)}>
                    <span className="hero-kicker-dot" aria-hidden="true" />
                    {profession} <span aria-hidden="true">/</span> Indonesia
                </motion.p>

                <motion.div className="hero-editorial-heading" initial={initial} animate={visible} transition={transition(0.12, 0.6)}>
                    <p className="hero-name">{name} <span>{handle}</span></p>
                    <h1 id="hero-title" className="h-display">
                        Android performance, tuned below the app layer<span className="hero-period">.</span>
                    </h1>
                    <p className="lead">{about}</p>
                </motion.div>

                <motion.div className="cta-row hero-actions" initial={initial} animate={visible} transition={transition(0.22)}>
                    <motion.a
                        className="button-primary"
                        href={workHref}
                        whileHover={reduceMotion ? undefined : { y: -2, backgroundColor: 'var(--md-sys-color-primary-container)', color: 'var(--md-sys-color-on-primary-container)' }}
                        whileFocus={reduceMotion ? undefined : { y: -2, backgroundColor: 'var(--md-sys-color-primary-container)', color: 'var(--md-sys-color-on-primary-container)' }}
                        whileTap={reduceMotion ? undefined : { y: 0, scale: 0.98 }}
                        transition={{ duration: 0.18 }}
                    >
                        Explore the modules <ArrowDown aria-hidden="true" size={17} />
                    </motion.a>
                    <motion.a
                        className="button-secondary"
                        href={contactHref}
                        whileHover={reduceMotion ? undefined : { y: -2, backgroundColor: 'var(--md-sys-color-surface-container-low)' }}
                        whileFocus={reduceMotion ? undefined : { y: -2, backgroundColor: 'var(--md-sys-color-surface-container-low)' }}
                        whileTap={reduceMotion ? undefined : { y: 0, scale: 0.98 }}
                        transition={{ duration: 0.18 }}
                    >
                        Start a conversation <ArrowUpRight aria-hidden="true" size={17} />
                    </motion.a>
                </motion.div>

                <motion.div className="hero-facts" initial={initial} animate={visible} transition={transition(0.3)}>
                    <p><strong>{moduleCount}</strong><span>open-source modules</span></p>
                    <p><strong>{yearsMaintaining}+</strong><span>years maintaining</span></p>
                    <nav className="hero-socials" aria-label="Social links">
                        {socials.map((social) => {
                            const Icon = socialIcons[social.icon];
                            return (
                                <motion.a
                                    key={social.name}
                                    href={social.href}
                                    aria-label={`${name} on ${social.name}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    whileHover={reduceMotion ? undefined : { y: -2, backgroundColor: 'var(--md-sys-color-surface-container-low)', color: 'var(--md-sys-color-primary)' }}
                                    whileFocus={reduceMotion ? undefined : { y: -2, backgroundColor: 'var(--md-sys-color-surface-container-low)', color: 'var(--md-sys-color-primary)' }}
                                    whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                                    transition={{ duration: 0.18 }}
                                >
                                    <Icon aria-hidden="true" size={18} />
                                </motion.a>
                            );
                        })}
                    </nav>
                </motion.div>
            </div>

            <motion.div
                className="hero-editorial-portrait"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={transition(0.16, 0.65)}
            >
                <div className="portrait-plate">
                    <img src={portraitSrc} alt={portraitAlt} width={600} height={750} fetchPriority="high" />
                </div>
                <motion.a
                    href={featuredProject.href}
                    className="featured-module"
                    whileHover={reduceMotion ? undefined : { y: -4 }}
                    whileFocus={reduceMotion ? undefined : { y: -4 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                    transition={{ duration: 0.18 }}
                >
                    <span className="featured-module-copy">
                        <span className="label">Latest module</span>
                        <strong>{featuredProject.title}</strong>
                        <span>{featuredProject.summary}</span>
                    </span>
                    <ArrowUpRight className="featured-module-arrow" aria-hidden="true" size={20} />
                </motion.a>
            </motion.div>
        </section>
    );
}
