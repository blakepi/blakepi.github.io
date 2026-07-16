// @ts-check
import { defineConfig } from 'astro/config';

const githubRepository = process.env.GITHUB_REPOSITORY?.split('/')[1];
const repositoryName = process.env.REPOSITORY_NAME ?? githubRepository ?? 'blakepi.github.io';
const isUserSite = repositoryName.endsWith('.github.io');

export default defineConfig({
	site: process.env.SITE_URL ?? 'https://blakepi.github.io',
	base: process.env.BASE_PATH ?? (isUserSite ? '/' : `/${repositoryName}`),
	trailingSlash: 'always',
});
