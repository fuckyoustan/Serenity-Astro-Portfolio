import { animate, inView } from 'framer-motion/dom';

const revealElements = new WeakSet<Element>();
const staggerGroups = new WeakSet<Element>();
const hoverElements = new WeakSet<HTMLElement>();
const anchorLinks = new WeakSet<HTMLAnchorElement>();
const backToTopButtons = new WeakSet<HTMLElement>();
const appBarStates = new WeakMap<HTMLElement, boolean>();
const backToTopStates = new WeakMap<HTMLElement, boolean>();

const shortTransition = { duration: 0.22, ease: 'easeOut' as const };
const revealTransition = { duration: 0.5, ease: [0.2, 0, 0, 1] as const };
const staggerInterval = 0.075;
const maxStaggerDelay = 0.375;

let scrollControlsBound = false;
let scrollAnimation: ReturnType<typeof animate> | undefined;
let inputMethod: 'keyboard' | 'pointer' = 'keyboard';
let inputMethodBound = false;

function reducedMotion(): boolean {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function token(name: string): string {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function motionTargets(element: HTMLElement, active: boolean): Record<string, string | number> {
    const variant = element.dataset.motionHover;
    const surfaceLow = token('--md-sys-color-surface-container-low');
    const surfaceHigh = token('--md-sys-color-surface-container-high');
    const onSurface = token('--md-sys-color-on-surface');
    const onSurfaceVariant = token('--md-sys-color-on-surface-variant');
    const primary = token('--md-sys-color-primary');

    switch (variant) {
        case 'text':
            return { color: active ? token('--md-sys-color-on-primary-container') : primary };
        case 'text-primary':
            return { color: active ? primary : onSurface };
        case 'nav':
            return {
                color: active
                    ? onSurface
                    : element.getAttribute('aria-current') === 'page'
                      ? primary
                      : onSurfaceVariant,
            };
        case 'row':
            return { backgroundColor: active ? surfaceLow : 'transparent' };
        case 'card':
            return { backgroundColor: active ? surfaceHigh : surfaceLow };
        case 'repo':
            return {
                color: active ? onSurface : onSurfaceVariant,
                backgroundColor: active ? surfaceLow : 'transparent',
                scale: active ? 1.05 : 1,
            };
        case 'pager':
            return {
                backgroundColor: active ? surfaceLow : 'transparent',
                y: active ? -2 : 0,
            };
        case 'plate':
            return {
                borderRadius: token(active ? '--shape-plate-round' : '--shape-plate'),
                backgroundColor: token(
                    active ? '--md-sys-color-surface-container' : '--md-sys-color-surface-container-low'
                ),
            };
        case 'skip':
            return { y: active ? 0 : -64 };
        case 'icon':
            return { y: active ? -1 : 0, scale: active ? 1.06 : 1 };
        case 'lift':
            return { y: active ? -2 : 0, scale: active ? 1.01 : 1 };
        case 'button':
            return { y: active ? -1 : 0, scale: active ? 1.015 : 1 };
        case 'top':
            return { scale: active ? 1.06 : 1 };
        default:
            return {};
    }
}

function reveal(element: Element): void {
    if (!(element instanceof HTMLElement)) return;
    if (revealElements.has(element)) return;
    revealElements.add(element);

    if (reducedMotion()) return;

    element.style.opacity = '0';
    element.style.transform = 'translateY(14px)';
    let played = false;
    inView(
        element,
        () => {
            if (played) return;
            played = true;
            animate(element, { opacity: [0, 1], y: [14, 0] }, revealTransition);
        },
        { amount: 0.12, margin: '0px 0px -5% 0px' }
    );
}

function revealStagger(group: Element): void {
    if (staggerGroups.has(group)) return;
    staggerGroups.add(group);

    const items = Array.from(group.querySelectorAll<HTMLElement>('[data-motion-item]'));
    if (items.length === 0 || reducedMotion()) return;
    items.forEach((item) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(12px)';
    });

    let played = false;
    inView(
        group,
        () => {
            if (played) return;
            played = true;
            items.forEach((item, index) => {
                animate(
                    item,
                    { opacity: [0, 1], y: [12, 0] },
                    {
                        ...revealTransition,
                        delay: Math.min(index * staggerInterval, maxStaggerDelay),
                    }
                );
            });
        },
        { amount: 0.08, margin: '0px 0px -5% 0px' }
    );
}

function bindHover(element: HTMLElement): void {
    if (hoverElements.has(element) || !element.dataset.motionHover) return;
    hoverElements.add(element);

    const rowTitle = element.dataset.motionHover === 'row'
        ? element.querySelector<HTMLElement>('.row-title')
        : null;
    let pointerActive = false;
    let focusActive = false;

    const apply = () => {
        const active = pointerActive || focusActive;
        const transition = reducedMotion() ? { duration: 0 } : shortTransition;
        animate(element, motionTargets(element, active), transition);

        if (rowTitle) {
            animate(
                rowTitle,
                { color: active ? token('--md-sys-color-primary') : token('--md-sys-color-on-surface') },
                transition
            );
        }
    };

    if (window.matchMedia('(hover: hover)').matches) {
        element.addEventListener('pointerenter', () => {
            inputMethod = 'pointer';
            pointerActive = true;
            apply();
        });
        element.addEventListener('pointerleave', () => {
            pointerActive = false;
            apply();
        });
    }

    element.addEventListener('focusin', () => {
        focusActive = inputMethod === 'keyboard';
        apply();
    });
    element.addEventListener('focusout', (event) => {
        if (event.relatedTarget instanceof Node && element.contains(event.relatedTarget)) return;
        focusActive = false;
        apply();
    });

    if (element.matches(':focus-visible')) {
        focusActive = true;
        apply();
    }
}

function scrollToPosition(top: number): void {
    const destination = Math.max(0, top);
    scrollAnimation?.stop();
    if (reducedMotion()) {
        window.scrollTo({ top: destination, behavior: 'auto' });
        return;
    }

    scrollAnimation = animate(window.scrollY, destination, {
        duration: 0.65,
        ease: [0.2, 0, 0, 1],
        onUpdate: (latest) => window.scrollTo(0, latest),
    });
}

function bindAnchorScroll(link: HTMLAnchorElement): void {
    if (anchorLinks.has(link) || link.classList.contains('skip-link')) return;
    anchorLinks.add(link);

    link.addEventListener('click', (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
        }

        const hash = link.getAttribute('href');
        if (!hash || hash === '#') return;

        let target: HTMLElement | null = null;
        try {
            target = document.querySelector<HTMLElement>(hash);
        } catch {
            return;
        }
        if (!target) return;

        event.preventDefault();
        window.history.pushState(null, '', hash);
        scrollToPosition(target.getBoundingClientRect().top + window.scrollY);
    });
}

function updateScrollControls(animateChanges: boolean): void {
    const scrolled = window.scrollY > 8;
    const appBar = document.getElementById('appBar');
    if (appBar) {
        const previous = appBarStates.get(appBar);
        if (previous !== scrolled) {
            appBarStates.set(appBar, scrolled);
            animate(
                appBar,
                {
                    backgroundColor: token(
                        scrolled ? '--md-sys-color-surface-container' : '--md-sys-color-surface'
                    ),
                    borderColor: scrolled ? token('--md-sys-color-outline-variant') : 'transparent',
                },
                animateChanges && !reducedMotion() ? shortTransition : { duration: 0 }
            );
        }
    }

    const backToTop = document.getElementById('toTop');
    if (backToTop) {
        if (!backToTopButtons.has(backToTop)) {
            backToTopButtons.add(backToTop);
            backToTop.addEventListener('click', () => scrollToPosition(0));
        }

        const visible = window.scrollY > 480;
        const previous = backToTopStates.get(backToTop);
        if (previous !== visible) {
            backToTopStates.set(backToTop, visible);
            backToTop.style.pointerEvents = visible ? 'auto' : 'none';
            animate(
                backToTop,
                { opacity: visible ? 1 : 0, y: visible ? 0 : 12 },
                animateChanges && !reducedMotion() ? shortTransition : { duration: 0 }
            );
        }
    }
}

function bindScrollControls(): void {
    updateScrollControls(false);
    if (scrollControlsBound) return;
    scrollControlsBound = true;

    window.addEventListener('scroll', () => updateScrollControls(true), { passive: true });
    new MutationObserver(() => {
        const appBar = document.getElementById('appBar');
        if (appBar) appBarStates.delete(appBar);
        updateScrollControls(true);
    }).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme'],
    });
}

export function initMotion(root: ParentNode = document): void {
    if (!inputMethodBound) {
        inputMethodBound = true;
        document.addEventListener('pointerdown', () => {
            inputMethod = 'pointer';
        }, { capture: true, passive: true });
        document.addEventListener('keydown', () => {
            inputMethod = 'keyboard';
        }, true);
    }

    const elements = (selector: string): Element[] => {
        const found = Array.from(root.querySelectorAll(selector));
        if (root instanceof Element && root.matches(selector)) found.unshift(root);
        return found;
    };

    elements('[data-motion-reveal]').forEach(reveal);
    elements('[data-motion-stagger]').forEach(revealStagger);
    elements('[data-motion-hover]').forEach((element) => bindHover(element as HTMLElement));
    elements('.article a').forEach((element) => {
        const link = element as HTMLElement;
        link.dataset.motionHover = 'text';
        bindHover(link);
    });
    elements('a[href^="#"]').forEach((element) => bindAnchorScroll(element as HTMLAnchorElement));

    bindScrollControls();
    document.documentElement.dataset.motionReady = '';
}

export function animateMobileNav(panel: HTMLElement, opening: boolean, onComplete?: () => void): void {
    const backdrop = panel.querySelector<HTMLElement>('.mobile-nav-backdrop');
    const sheet = panel.querySelector<HTMLElement>('.mobile-nav-sheet');
    const duration = reducedMotion() ? 0 : 0.24;
    if (!backdrop || !sheet) {
        onComplete?.();
        return;
    }

    animate(backdrop, { opacity: opening ? [0, 1] : [1, 0] }, { duration, ease: 'easeOut' });
    animate(sheet, { x: opening ? ['100%', '0%'] : ['0%', '100%'], opacity: opening ? [0.7, 1] : [1, 0.7] }, {
        duration,
        ease: [0.2, 0, 0, 1],
        onComplete,
    });
}
