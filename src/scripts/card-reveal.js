import { prefersReducedMotion } from './gsap.js';
import { shuffle } from './shuffle.js';

const PX = 6; // pixel size in CSS px
const DURATION = 450; // ms for a full reveal
const states = new WeakMap();

function setup(folder) {
	const img = folder.querySelector('img');
	if (!img?.complete || !img.naturalWidth) return null;
	const { width: w, height: h } = folder.getBoundingClientRect();
	const dpr = Math.min(devicePixelRatio || 1, 2);
	const cols = Math.ceil(w / PX);
	const rows = Math.ceil(h / PX);

	// Colour cover cropped like object-fit: cover, at canvas resolution.
	const source = document.createElement('canvas');
	source.width = Math.round(w * dpr);
	source.height = Math.round(h * dpr);
	// naturalWidth is density-corrected for srcset images, so place the whole image
	// (5-argument drawImage) instead of cropping in source pixels.
	const scale = Math.max(source.width / img.naturalWidth, source.height / img.naturalHeight);
	const dw = img.naturalWidth * scale;
	const dh = img.naturalHeight * scale;
	source.getContext('2d').drawImage(img, (source.width - dw) / 2, (source.height - dh) / 2, dw, dh);

	const canvas = Object.assign(document.createElement('canvas'), { width: source.width, height: source.height });
	canvas.setAttribute('aria-hidden', 'true');
	folder.append(canvas);

	const order = shuffle([...Array(cols * rows).keys()]);

	return { ctx: canvas.getContext('2d'), source, order, cols, block: PX * dpr, shown: 0, target: 0, raf: 0, last: 0 };
}

function draw(state, upTo) {
	const { ctx, source, order, cols, block } = state;
	while (state.shown < upTo) {
		const i = order[state.shown++];
		const x = (i % cols) * block;
		const y = Math.floor(i / cols) * block;
		ctx.drawImage(source, x, y, block, block, x, y, block, block);
	}
	while (state.shown > upTo) {
		const i = order[--state.shown];
		ctx.clearRect((i % cols) * block, Math.floor(i / cols) * block, block, block);
	}
}

function animate(folder, on) {
	let state = states.get(folder);
	if (!state || state.stale) {
		state?.ctx.canvas.remove();
		state = setup(folder);
		if (!state) return;
		states.set(folder, state);
	}
	state.target = on ? state.order.length : 0;
	if (prefersReducedMotion()) return draw(state, state.target);
	cancelAnimationFrame(state.raf);
	state.last = performance.now();
	const perMs = state.order.length / DURATION;
	const tick = (now) => {
		const step = Math.max(1, Math.round((now - state.last) * perMs));
		state.last = now;
		const next = state.target > state.shown ? Math.min(state.target, state.shown + step) : Math.max(state.target, state.shown - step);
		draw(state, next);
		if (state.shown !== state.target) state.raf = requestAnimationFrame(tick);
	};
	state.raf = requestAnimationFrame(tick);
}

const folderOf = (link) => link.querySelector('.card__folder');

/**
 * Project cards on hover: the colour cover appears in square pixels in random order,
 * drawn on a canvas over the black-and-white image, and leaves again in reverse.
 * Listens on the document, so it keeps working after page transitions.
 */
export function initCardReveal() {
	if (matchMedia('(hover: hover)').matches) {
		document.addEventListener('pointerover', (e) => {
			const link = e.target.closest?.('.card__link');
			if (link && !link.contains(e.relatedTarget)) animate(folderOf(link), true);
		});
		document.addEventListener('pointerout', (e) => {
			const link = e.target.closest?.('.card__link');
			if (link && !link.contains(e.relatedTarget)) animate(folderOf(link), false);
		});
	}
	document.addEventListener('focusin', (e) => {
		if (e.target.matches?.('.card__link:focus-visible')) animate(folderOf(e.target), true);
	});
	document.addEventListener('focusout', (e) => {
		if (e.target.matches?.('.card__link')) animate(folderOf(e.target), false);
	});

	// A resized folder needs a fresh canvas at its new size.
	addEventListener('resize', () => {
		document.querySelectorAll('.card__folder').forEach((f) => {
			const s = states.get(f);
			if (s) s.stale = true;
		});
	});
}
