import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap.js';

/**
 * Page transitions on top of Astro's <ClientRouter />.
 *
 * Lifecycle:
 *  1. astro:before-preparation → wrap Astro's loader so the overlay wipes in
 *     while the next page is fetched (both run in parallel).
 *  2. Astro swaps the DOM underneath the persisted overlay.
 *  3. astro:page-load → `playEnter()` wipes the overlay away.
 */

const BLOCK = 56; // px; the size of one "pixel"

let isCovered = false;
let timeline;
let defaultLabel;

const getOverlay = () => document.querySelector('[data-transition-overlay]');

/** Fills the overlay with a grid of blocks that covers the viewport (rebuilt when its size changes). */
function getBlocks(overlay) {
	const grid = overlay.querySelector('[data-transition-pixels]');
	const cols = Math.ceil(innerWidth / BLOCK);
	const rows = Math.ceil(innerHeight / BLOCK);

	if (grid.children.length !== cols * rows) {
		grid.style.setProperty('--cols', cols);
		grid.style.setProperty('--rows', rows);
		grid.replaceChildren(...Array.from({ length: cols * rows }, () => document.createElement('span')));
	}

	// Bottom rows go first, with noise so it reads as pixels popping in, not a straight line.
	const delay = (i) => (1 - Math.floor(i / cols) / Math.max(rows - 1, 1)) * 0.45 + Math.random() * 0.3;
	return { blocks: grid.children, delay };
}

function coverScreen(labelText) {
	const overlay = getOverlay();
	if (!overlay || prefersReducedMotion()) return Promise.resolve();

	const label = overlay.querySelector('[data-transition-label]');
	defaultLabel ??= label.textContent;
	label.textContent = labelText ?? defaultLabel;

	timeline?.kill();
	isCovered = true;

	const { blocks, delay } = getBlocks(overlay);
	timeline = gsap
		.timeline()
		.set(blocks, { opacity: 0 })
		.to(blocks, { opacity: 1, duration: 0.01, stagger: delay })
		.fromTo(label, { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6 }, '-=0.3');

	return timeline.then();
}

/** Reveals the new page. Returns true when an exit animation was playing. */
export function playEnter() {
	if (!isCovered) return false;
	isCovered = false;

	const overlay = getOverlay();
	const label = overlay.querySelector('[data-transition-label]');

	timeline?.kill();
	const { blocks, delay } = getBlocks(overlay);
	timeline = gsap
		.timeline()
		.to(label, { yPercent: -60, autoAlpha: 0, duration: 0.4, ease: 'power3.in' })
		.to(blocks, { opacity: 0, duration: 0.01, stagger: delay }, '-=0.1');

	return true;
}

export function initPageTransitions() {
	document.addEventListener('astro:before-preparation', (event) => {
		const trigger = event.sourceElement?.closest('[data-transition-title]');
		const loadPage = event.loader;

		event.loader = async () => {
			await Promise.all([coverScreen(trigger?.dataset.transitionTitle), loadPage()]);
		};
	});

	// Jumps to #anchors on the new page should happen instantly under the overlay,
	// not as a visible smooth scroll. Smooth scrolling comes back once the page is in.
	document.addEventListener('astro:before-swap', (event) => {
		event.newDocument.documentElement.style.scrollBehavior = 'auto';
	});

	// ScrollTrigger caches the scroll position. When the page swaps, that cache can still hold the old page's
	// position, and its next refresh scrolls back there, so a project opened halfway down. Astro has already
	// set the right position by now, so hand that one over.
	document.addEventListener('astro:after-swap', () => ScrollTrigger.getScrollFunc(window)(scrollY));

	document.addEventListener('astro:page-load', () => {
		document.documentElement.style.removeProperty('scroll-behavior');
	});
}
