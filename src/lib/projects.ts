import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type Discipline = Project['data']['discipline'];

export interface Access {
	/** Source is readable. */
	src: boolean;
	/** There is something running you can go use. */
	live: boolean;
	/** There is a written breakdown worth reading. */
	doc: boolean;
}

export function accessOf(project: Project): Access {
	return {
		src: Boolean(project.data.repoUrl),
		live: Boolean(project.data.liveUrl),
		doc: (project.body ?? '').trim().length > 0,
	};
}

/** Where a record's title should send you: the writeup if there is one, else the best link. */
export function primaryHref(project: Project): string | undefined {
	const access = accessOf(project);
	if (access.doc) return `/projects/${project.id}/`;
	return project.data.liveUrl ?? project.data.repoUrl;
}

/**
 * The page reads in this order, and it is an argument: the discipline you lead
 * with is the one you want to be hired for. Each line is what the discipline
 * means here, in plain words — not a definition of the field.
 */
const DISCIPLINES: { id: Discipline; name: string; define: string }[] = [
	{
		id: 'machine-learning',
		name: 'Machine learning',
		define:
			'Training pipelines, evaluation you can actually trust, and getting a model served without surprises.',
	},
	{
		id: 'full-stack',
		name: 'Full stack',
		define: 'Product work end to end — schema, server, and the interface people actually click.',
	},
	{
		id: 'systems',
		name: 'Systems and data',
		define:
			'The layer underneath: correctness under load, migrations that cannot lose anything, and tools that keep the rest honest.',
	},
];

export interface DisciplineGroup {
	id: Discipline;
	name: string;
	define: string;
	projects: Project[];
}

/**
 * Hand-placed entries lead, in the order they were placed. Everything else
 * follows by recency, ties broken alphabetically so the order never wobbles
 * between builds.
 */
function byStanding(a: Project, b: Project): number {
	/* Subtracting would give NaN for two unplaced entries, so compare, don't subtract. */
	const left = a.data.order ?? Infinity;
	const right = b.data.order ?? Infinity;
	if (left !== right) return left < right ? -1 : 1;
	return b.data.year - a.data.year || a.data.title.localeCompare(b.data.title);
}

export async function getProjects(): Promise<Project[]> {
	const all = await getCollection('projects', ({ data }) =>
		import.meta.env.PROD ? !data.draft : true,
	);
	return all.sort(byStanding);
}

/**
 * The homepage groups on discipline rather than year, so chronology never
 * becomes the structure. An empty discipline is dropped entirely — a heading
 * over nothing advertises the gap.
 */
export async function getDisciplineGroups(): Promise<DisciplineGroup[]> {
	const projects = await getProjects();
	return DISCIPLINES.map((discipline) => ({
		...discipline,
		projects: projects.filter((project) => project.data.discipline === discipline.id),
	})).filter((group) => group.projects.length > 0);
}
