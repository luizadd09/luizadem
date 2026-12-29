/** Content of the Miles & Meals case study: the text and pictures of its lists, cards and tables. */
import ForkKnife from '../../../assets/projects/miles-and-meals/svg/stamp-fork.svg';
import Bowl from '../../../assets/projects/miles-and-meals/svg/stamp-bowl.svg';
import Pan from '../../../assets/projects/miles-and-meals/svg/stamp-pan.svg';
import DumplingOneM from '../../../assets/projects/miles-and-meals/svg/stamp-dumpling.svg';
import mb01 from '../../../assets/projects/miles-and-meals/moodboard/mb-01.jpg';
import mb02 from '../../../assets/projects/miles-and-meals/moodboard/mb-02.jpg';
import mb03 from '../../../assets/projects/miles-and-meals/moodboard/mb-03.jpg';
import mb04 from '../../../assets/projects/miles-and-meals/moodboard/mb-04.jpg';
import mb05 from '../../../assets/projects/miles-and-meals/moodboard/mb-05.jpg';
import mb06 from '../../../assets/projects/miles-and-meals/moodboard/mb-06.jpg';
import mb07 from '../../../assets/projects/miles-and-meals/moodboard/mb-07.jpg';
import mb08 from '../../../assets/projects/miles-and-meals/moodboard/mb-08.jpg';
import mb09 from '../../../assets/projects/miles-and-meals/moodboard/mb-09.jpg';
import mb10 from '../../../assets/projects/miles-and-meals/moodboard/mb-10.jpg';
import mb11 from '../../../assets/projects/miles-and-meals/moodboard/mb-11.jpg';
import mb12 from '../../../assets/projects/miles-and-meals/moodboard/mb-12.jpg';
import phTable from '../../../assets/projects/miles-and-meals/guidelines/photo-table.jpg';
import phTomatoes from '../../../assets/projects/miles-and-meals/guidelines/photo-tomatoes.jpg';
import phCart from '../../../assets/projects/miles-and-meals/guidelines/photo-food-cart.jpg';
import phShutters from '../../../assets/projects/miles-and-meals/guidelines/photo-shutters.jpg';
import phTacos from '../../../assets/projects/miles-and-meals/guidelines/photo-tacos.jpg';
import phStools from '../../../assets/projects/miles-and-meals/guidelines/photo-stools.jpg';
import phStickers from '../../../assets/projects/miles-and-meals/guidelines/photo-stickers.jpg';
import scrHome from '../../../assets/projects/miles-and-meals/screen-home-3x.png';
import scrMyBox from '../../../assets/projects/miles-and-meals/screen-my-box-3x.png';
import scrRecipe from '../../../assets/projects/miles-and-meals/screen-recipe-3x.png';
import scrCooking from '../../../assets/projects/miles-and-meals/screen-cooking-3x.png';

// Icons are exported from the Figma symbols at stamp coordinates; `frame` is that symbol's inner border.
export const explorations = [
	{ label: '01 · Stamp + utensils', title: 'Stamp with fork and knife', Icon: ForkKnife, frame: '6.43% 8.33%',
		why: 'The first mark. The stamp was better than a sticker and fit the “letter from another city” idea, so it stayed. The utensils didn’t: a fork (even one shaped like an “m”) and chopsticks aren’t culturally versatile.' },
	{ label: '02 · Bowl', title: 'Bowl with steam', Icon: Bowl, frame: '10% 11.67%',
		why: 'Food-related and readable, but a bowl in a stamp is boring. It could be any noodle bar, and nothing about it says Miles & Meals.' },
	{ label: '03 · Pan', title: 'Pan with an M', Icon: Pan, frame: '10% 11.67%',
		why: 'The round part could work as a simple sticker, but it looks bad as a small icon. On its own, an M in a circle has no relation to food.' },
	{ label: '04 · Dumpling + one M', title: 'Dumpling with one M', Icon: DumplingOneM, frame: '6.43% 8.33%',
		why: 'Close: food-related and works small. But there is only one M, sitting on top of the icon. The letters look better when they are subtle and part of the icon itself.' },
];

// Rejected palettes, colours and reasons from the Figma board “Brand · Colour options”.
export const palettes = [
	{ label: '01 · Night market', title: 'Navy, mustard and sage', colours: ['#1B1F3B', '#E63B2E', '#F2B632', '#3FA37C', '#F6EFE3'],
		liked: 'The dark base has the mood of a night market.',
		why: 'It is a safe, familiar mix seen on many food brands. Next to lime and pink it looks dull, and it doesn’t stand out on a shelf, a doorstep or an app screen.' },
	{ label: '02 · Purple', title: 'Plum, purple and orange', colours: ['#22102F', '#6A2FA0', '#E5326F', '#FFB21A', '#FFF8EC'],
		liked: 'Purple is rare in food.',
		why: 'The dark plum and purple make the whole set heavy and muted. The pink and orange get lost against them, so the loud contrast I wanted is gone.' },
	{ label: '03 · Tomato + lemon', title: 'Red, blue and yellow', colours: ['#24170F', '#E3342B', '#1C3FAA', '#FFE14A', '#FFFDF5'],
		liked: 'Tomato and lemon read as food instantly.',
		why: 'Primary colours are what people expect from food. It feels generic and blends in with every pizza box and supermarket brand.' },
];

// Positioning map: dot centres in % of the plot, from the Figma map (price → right, story → up).
export const competitors = [
	{ name: 'Miles & Meals', x: 25.4, y: 18.4, us: true },
	{ name: 'ChefMaison', x: 86.3, y: 25.8 },
	{ name: 'eFarmz', x: 41.4, y: 43.6 },
	{ name: 'Little Green Box', x: 23.1, y: 53.6 },
	{ name: 'Foodbag', x: 46.9, y: 61.4, flip: true }, // name on the left, clear of Ekomenu
	{ name: 'Ekomenu', x: 61.8, y: 63.6 },
	{ name: 'Marley Spoon', x: 74.7, y: 72.5 },
	{ name: 'AH verspakketten', x: 18.3, y: 78.1 },
	{ name: 'HelloFresh', x: 56.4, y: 81.4 },
	{ name: 'Dinnerly', x: 10.9, y: 88.1 },
];

export const fixes = [
	{ tone: 'lime', title: 'Billing and cancel traps', fix: 'The change deadline on every delivery ticket, a reminder on the last day, cancel in two taps.' },
	{ tone: 'pink', title: 'Missing or unsorted ingredients', fix: 'One numbered pouch per recipe, a “What’s inside” checklist, report a missing item in two taps.' },
	{ tone: 'lime', title: 'Cooking takes longer than the card says', fix: 'Times tested by home cooks, and a cooking mode with a photo and timer for every step.' },
];

export const boxes = [
	{ name: 'Local Legend', size: '380 × 280 × 100 mm', tone: 'red',
		text: 'The classics people grow up with and order without looking at the menu.' },
	{ name: 'Street Made', size: '380 × 280 × 140 mm', tone: 'black',
		text: 'Fast and loud: smoke, heat, crunch and layered sauces, for limited kitchen time.' },
	{ name: 'Neighbourhood Bakes', size: '380 × 280 × 180 mm', tone: 'pink',
		text: 'Fritters, breads and sticky sweets: the snacks sold on corners and markets.' },
];

export const stickers = [
	{ n: '01', name: 'Theme label', text: 'The box name in Bungee on the theme colour: red, black or pink.' },
	{ n: '02', name: 'Boarding-pass seal', text: 'Seals the lid with city, date and servings. Tear the CHECK IN stub to open; its QR stamps the city into the app passport.' },
	{ n: '03', name: 'Edition stamp', text: 'City code and edition number, a new one every edition.' },
];

// "How might we" questions from the research.
export const questions = [
	{ topic: 'Confidence', tone: 'red', text: 'make an unknown street dish feel safe to cook the first time?' },
	{ topic: 'Story', tone: 'black', text: "make the local cook's story part of cooking, not a leaflet nobody reads?" },
	{ topic: 'Control', tone: 'pink', text: 'make the two-week deadline feel like control, not a trap?' },
	{ topic: 'Trust', tone: 'lime', text: 'make sure nothing is missing, and fix it fast if it is?' },
];

// Concept scores from the Figma ideation board: letters, market stall, notebook.
export const scores = [
	{ name: 'Says street food + travel', points: [3, 3, 1] },
	{ name: 'Works for every cuisine', points: [3, 1, 3] },
	{ name: 'Readable as a small app icon', points: [3, 1, 2] },
	{ name: 'Cheap to change per city', points: [3, 2, 3] },
	{ name: 'Feels warm and authentic', points: [2, 3, 2] },
	{ name: 'Fits a clear app UI', points: [3, 1, 2] },
];

// Logo in use: background, stamp colour, stamp ink, text and ampersand.
export const logoUses = [
	{ bg: '#FFF7EE', stamp: '#C42A1C', ink: '#FFF7EE', text: '#161412', amp: '#C42A1C' },
	{ bg: '#161412', stamp: '#C8E03C', ink: '#161412', text: '#FFF7EE', amp: '#C8E03C' },
	{ bg: '#C42A1C', stamp: '#FFF7EE', ink: '#C42A1C', text: '#FFF7EE', amp: '#FFF7EE' },
	{ bg: '#FF8FB3', stamp: '#161412', ink: '#FF8FB3', text: '#161412', amp: '#161412' },
];

export const overview = [
	{ src: scrHome, name: 'Home', alt: "Home with this week's delivery ticket" },
	{ src: scrMyBox, name: 'My box', alt: 'My box with dated delivery tickets' },
	{ src: scrRecipe, name: 'Recipe', alt: 'The tacos al pastor recipe' },
	{ src: scrCooking, name: 'Cooking mode', alt: 'Cooking mode, step one' },
];

// App features: each answers a pain point or a question from the research.
export const features = [
	{ n: '01', tone: 'lime', title: 'Every delivery is a ticket',
		text: 'Black means on the way, pink paused, lime scheduled. The change deadline sits on every ticket, and on the last day a banner on Home says so.',
		answers: 'Billing and cancel traps' },
	{ n: '02', tone: 'pink', title: 'Nothing goes missing',
		text: 'One numbered pouch per recipe, a “What’s inside” checklist and a “fridge first” note. If something is missing, reporting it and getting the money back takes two taps.',
		answers: 'Missing or unsorted ingredients' },
	{ n: '03', tone: 'lime', title: 'A photo for every step',
		text: 'Times tested by five home cooks, not chefs. Cooking mode shows one step at a time with a photo, what you need, a timer and a tip from the cook.',
		answers: 'Cooking takes longer than the card says' },
	{ n: '04', tone: 'pink', title: 'The cook’s city, not a leaflet',
		text: 'Each edition has a city page with the cook who developed the recipes, their corner and their dishes. Cooking all four earns the city stamp in your passport.',
		answers: 'How might we make the cook’s story part of cooking?' },
	{ n: '05', tone: 'lime', title: 'A box that fits your week',
		text: 'Six short onboarding steps: themes, diet, servings with the price per portion, rhythm and a fixed delivery moment. Everything can change until two weeks before delivery.',
		answers: 'How might we make the deadline feel like control?' },
];

export const moodPhotos = [
	{ src: mb01, alt: 'A hand spooning coriander onto tacos against a yellow wall' },
	{ src: mb02, alt: 'A red plastic table and stools on a pavement by a brick wall' },
	{ src: mb03, alt: 'Corrugated metal shutters with hand-painted orange lettering' },
	{ src: mb04, alt: 'Two friends at a table of nachos, fries and drinks in front of a red checked wall' },
	{ src: mb05, alt: 'Old postage stamps from around the world' },
	{ src: mb06, alt: 'A woman eating a snack in front of red food carts at night' },
	{ src: mb07, alt: 'A wall covered in stickers' },
	{ src: mb08, alt: 'Yellow and blue plastic stools under a fried-snacks sign' },
	{ src: mb09, alt: 'Tomatoes at a market stall with hand-written price signs' },
	{ src: mb10, alt: 'A hand holding a train ticket in front of a train' },
	{ src: mb11, alt: 'Yellow market awnings against a blue sky' },
	{ src: mb12, alt: 'A hand holding a taco on a white plate against a red wall' },
];

export const moodColours = ['#161412', '#C42A1C', '#FF8FB3', '#C8E03C', '#FFF7EE'];

export const photoGrid = [
	{ src: phTable, alt: 'Two friends at a table of nachos, fries and drinks in front of a red checked wall' },
	{ src: phTomatoes, alt: 'Tomatoes and cucumbers at a market stall with hand-written price signs' },
	{ src: phCart, alt: 'A woman eating a snack in front of red food carts at night' },
	{ src: phShutters, alt: 'Corrugated metal shutters with hand-painted orange lettering' },
	{ src: phTacos, alt: 'A hand spooning coriander onto tacos against a yellow wall' },
	{ src: phStools, alt: 'Yellow and blue plastic stools under a fried-snacks sign' },
	{ src: phStickers, alt: 'A wall covered in stickers' },
];

export const passFields = [
	['Class', 'Street Made'],
	['Cook', 'Nok, Yaowarat night market'],
	['Servings', '4 · Meat'],
	['Delivery', 'Thu 31 Dec · 8:00–12:00'],
	['Fridge first', 'Pouch 01 + 03'],
	['Inside', '4 pouches · 4 postcards · 1 extra'],
];

export const editions = [
	{ code: 'CDMX', n: '07', color: '#C42A1C', ink: '#FFF7EE' },
	{ code: 'BKK', n: '08', color: '#FF8FB3', ink: '#161412' },
	{ code: 'SEL', n: '09', color: '#C8E03C', ink: '#161412' },
	{ code: 'NAP', n: '10', color: '#161412', ink: '#FFF7EE' },
];

export const swatches = [
	{ name: 'Cream', hex: '#FFF7EE page · #FAF1E5 cards · 76%', use: 'The paper: page, plus a darker tint for cards', bg: '#FFF7EE', fg: '#161412' },
	{ name: 'Black', hex: '#161412 · 13%', use: 'Text, outlines, today’s ticket, nav', bg: '#161412', fg: '#FFF7EE' },
	{ name: 'Lime', hex: '#C8E03C · 6%', use: 'Buttons, selected, active tab', bg: '#C8E03C', fg: '#161412' },
	{ name: 'Pink', hex: '#FF8FB3 · 4%', use: 'Paused, tips, stickers', bg: '#FF8FB3', fg: '#161412' },
	{ name: 'Red', hex: '#C42A1C · 1%', use: 'Headlines only', bg: '#C42A1C', fg: '#FFF7EE' },
];

export const brandWords = [
	{ word: 'Authentic', tone: 'lime' },
	{ word: 'Curious', tone: 'pink' },
	{ word: 'Local', tone: 'plain' },
	{ word: 'Warm', tone: 'pink' },
	{ word: 'Transparent', tone: 'lime' },
];

// Brand guidelines: pages exported from the PDF (guide/page-01.jpg …), in order.
const guideFiles = import.meta.glob('../../../assets/projects/miles-and-meals/guide/page-*.jpg', { eager: true, import: 'default' });
const guideTitles = [
	'Cover', 'Brand board', 'The brand: personality and tone of voice', 'Logo: clear space and minimum size', 'Logo: the four versions',
	'Logo don’ts', 'Colour', 'Colour pairs that work and pairs that don’t', 'Typography', 'Using the type: do and don’t',
	'Travel paper', 'Photography: do and don’t', 'Packaging', 'The app', 'Checklist: before you send it',
];
export const guidePages = Object.keys(guideFiles)
	.sort()
	.map((file, i, { length }) => ({
		src: guideFiles[file],
		name: `${i + 1} / ${length}`,
		alt: `Page ${i + 1}. ${guideTitles[i]}`,
	}));
