import * as React from 'react';
import { motion, useReducedMotion } from 'motion/react';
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
    const enter = reduceMotion ? false : { opacity: 0, y: 18 };

    return (
        <section
            className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-center gap-12 px-[var(--gutter)] py-8 md:grid-cols-[minmax(0,1.1fr)_minmax(260px,0.9fr)] md:gap-16 md:py-14"
            aria-labelledby="hero-title"
        >
            <div className="flex flex-col items-start gap-6">
                <motion.p
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-2 text-sm font-medium text-muted-foreground"
                    initial={enter}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.05 }}
                >
                    <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
                    {profession} · Indonesia
                </motion.p>

                <motion.div
                    className="flex flex-col gap-5"
                    initial={enter}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.12 }}
                >
                    <p className="font-display text-base font-semibold text-muted-foreground">
                        {name} <span className="font-normal">({handle})</span>
                    </p>
                    <h1
                        id="hero-title"
                        className="max-w-[14ch] font-display text-[clamp(2.8rem,6.7vw,5.6rem)] font-bold leading-[0.98] tracking-[-0.045em]"
                    >
                        Android performance, tuned below the app layer<span className="text-primary">.</span>
                    </h1>
                    <p className="max-w-[39rem] text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                        {about}
                    </p>
                </motion.div>

                <motion.div
                    className="flex flex-wrap items-center gap-3"
                    initial={enter}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <a
                        className="inline-flex min-h-12 items-center gap-2 rounded-[20px] bg-primary px-5 font-medium text-[var(--md-sys-color-on-primary)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                        href={workHref}
                    >
                        Explore my modules <ArrowDown aria-hidden="true" size={17} />
                    </a>
                    <a
                        className="inline-flex min-h-12 items-center gap-2 rounded-[20px] border border-border px-5 font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                        href={contactHref}
                    >
                        Get in touch <ArrowUpRight aria-hidden="true" size={17} />
                    </a>
                </motion.div>

                <motion.div
                    className="mt-2 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-5"
                    initial={enter}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.28 }}
                >
                    <p className="text-sm text-muted-foreground">
                        <strong className="mr-2 font-display text-2xl text-foreground">{moduleCount}</strong>
                        open-source modules
                    </p>
                    <p className="text-sm text-muted-foreground">
                        <strong className="mr-2 font-display text-2xl text-foreground">{yearsMaintaining}+</strong>
                        years maintaining
                    </p>
                    <nav className="flex items-center gap-1" aria-label="Social links">
                        {socials.map((social) => {
                            const Icon = socialIcons[social.icon];
                            return (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    aria-label={`${name} on ${social.name}`}
                                    className="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <Icon aria-hidden="true" size={19} />
                                </a>
                            );
                        })}
                    </nav>
                </motion.div>
            </div>

            <motion.div
                className="relative mx-auto w-full max-w-[430px] md:justify-self-end"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16 }}
            >
                <div className="overflow-hidden rounded-[28px_28px_28px_0] border border-border bg-muted shadow-[0_24px_80px_-44px_var(--md-sys-color-shadow)]">
                    <img
                        src={portraitSrc}
                        alt={portraitAlt}
                        className="aspect-[4/5] w-full object-cover"
                        width={600}
                        height={750}
                        fetchPriority="high"
                    />
                </div>
                <a
                    href={featuredProject.href}
                    className="absolute -bottom-5 left-3 right-3 flex items-center justify-between gap-4 rounded-[20px] border border-border bg-background p-4 shadow-lg transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:left-8 sm:right-8"
                >
                    <span className="flex min-w-0 flex-col gap-1">
                        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                            Featured module
                        </span>
                        <span className="truncate font-display text-lg font-semibold">{featuredProject.title}</span>
                        <span className="line-clamp-2 text-sm leading-5 text-muted-foreground">{featuredProject.summary}</span>
                    </span>
                    <ArrowUpRight className="shrink-0 text-primary" aria-hidden="true" size={20} />
                </a>
            </motion.div>
        </section>
    );
}
