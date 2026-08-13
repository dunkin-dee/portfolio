/** Everything about you that appears on more than one page. Edit here, not in templates. */
export const site = {
	name: 'Dmitry Dube',
	role: 'Software Engineer',
	/** The masthead line. Say what you build and for whom — skip the adjectives. */
	blurb:
		'I build production ML systems and the full-stack products they sit inside, under conditions where failure is expensive. Some of the work below is open, some is running in production, and some I can only describe.',
	location: 'Harare, Zimbabwe',
	email: 'dima.dube@outlook.com',
	links: [
		{ label: 'GitHub', href: 'https://github.com/dunkin-dee' },
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/dmitry-dube/' },
	],
	url: 'https://dmitrydube.online',
} as const;
