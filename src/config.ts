export const siteConfig = {
	name: 'Blake',
	fullName: 'Blake — Researcher, Educator & Builder',
	description:
		'An independent home for research, open-source software, teaching, and ideas in progress.',
	email: 'hello@example.com',
	location: 'Based in the United States · Working everywhere',
	github: 'https://github.com/blakepi',
	youtube: 'https://www.youtube.com/',
	linkedin: 'https://www.linkedin.com/',
};

export const navigation = [
	{ label: 'Home', href: '' },
	{ label: 'About', href: 'about/' },
	{ label: 'Research', href: 'research/' },
	{ label: 'Software', href: 'software/' },
	{ label: 'Teaching', href: 'teaching/' },
	{ label: 'Blog', href: 'blog/' },
	{ label: 'Media', href: 'media/' },
	{ label: 'CV', href: 'cv/' },
	{ label: 'Contact', href: 'contact/' },
] as const;

export function withBase(path = '') {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	return `${base}/${path.replace(/^\//, '')}`;
}
