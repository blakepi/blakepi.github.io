export const siteConfig = {
	name: 'G. Blake Pierpoint',
	fullName: 'G. Blake Pierpoint',
	description: 'Medicine, computational neuroscience, physics, and scientific software.',
	github: 'https://github.com/blakepi',
	youtube: 'https://www.youtube.com/@blakepi-physicsvideos3855',
	medium: 'https://medium.com/@blakepi',
	linkedin: 'https://www.linkedin.com/in/gregory-pierpoint-17b872289/',
	orcid: 'https://orcid.org/0000-0001-8288-8549',
};

export const navigation = [
	{ label: 'Home', href: '' },
	{ label: 'About', href: 'about/' },
	{ label: 'Research', href: 'research/' },
	{ label: 'Projects', href: 'software/' },
	{ label: 'Writing', href: 'blog/' },
	{ label: 'Videos', href: 'media/' },
	{ label: 'CV', href: 'cv/' },
	{ label: 'Contact', href: 'contact/' },
] as const;

export function withBase(path = '') {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	return `${base}/${path.replace(/^\//, '')}`;
}
