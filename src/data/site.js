/** Internal link → path including the deploy sub-folder (astro.config `base`): url('/files/cv.pdf'). */
export const url = (path) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

/**
 * Site-wide content. Edit this file to update your personal details —
 * components read from here so nothing is hard-coded in markup.
 */
export const site = {
	name: 'Luiza Demianchuk',
	nameNative: 'Луїза Дем’янчук',
	role: 'Design + code',
	description:
		'Portfolio of Luiza Demianchuk, a Ukrainian graphic and web designer in Belgium: brand identity, UX and web design, illustration, packaging, social media and print, with an eye for quality and testing.',
	email: 'luizademianchuk@gmail.com',

	bio: [
		'Hi, I’m Luiza, a designer from Ukraine based in Belgium.',
		'I work with both design and code, and I like moving between the two. I learn quickly and adapt easily to how a team works.',
	],

	// Grouped skills shown under the bio (from LinkedIn and the CV).
	skills: [
		{ group: 'Design', items: ['Brand identity & logos', 'UX research', 'UI & web design', 'App prototyping', 'Packaging & print', 'Illustration', '2D animation', 'Social media & banners'] },
		{ group: 'Code', items: ['HTML', 'CSS', 'Figma to web', 'Basics of JavaScript, PHP, SQL and C++'] },
		{ group: 'Quality', items: ['Creative QA, almost 4 years', 'Manual testing', 'Jira', 'Postman', 'Charles', 'DBeaver'] },
		{ group: 'Tools', items: ['Figma', 'Photoshop', 'Illustrator', 'InDesign', 'Procreate', 'Maya', 'Unity', 'Excel'] },
		{ group: 'Languages', items: ['Ukrainian, native', 'English, fluent', 'Dutch, good', 'German, conversational'] },
	],

	// The PDFs live in public/files/.
	documents: [
		{ label: 'CV_eng', href: url('/files/Luiza_Demianchuk_CV_EN.pdf'), lang: 'en' },
		{ label: 'CV_nl', href: url('/files/Luiza_Demianchuk_CV_NL.pdf'), lang: 'nl' },
	],

	// Shown as buttons in the footer.
	socials: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/luiza-demianchuk/' }],
};
