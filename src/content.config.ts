import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * A project's "access tier" is never stored — it is derived from which links
 * exist and whether the entry has a body. Storing it would let it drift out of
 * sync with reality the first time a repo goes public.
 *
 *   src  -> repoUrl is set
 *   live -> liveUrl is set
 *   doc  -> the markdown body is non-empty
 */
const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		/** One line, present tense, says what it does — not what it is built with. */
		summary: z.string(),
		/**
		 * Two or three sentences, past tense: what you actually did. This is the
		 * homepage record — the reader decides from this whether to open the
		 * writeup, so it states the work, not its significance.
		 */
		did: z.string(),
		/**
		 * Which kind of engineering this was. The homepage groups on it, and a
		 * discipline with no entries does not render at all.
		 */
		discipline: z.enum(['machine-learning', 'full-stack', 'systems']),
		/** The year shown in the spec column, and the fallback sort key. */
		year: z.number().int(),
		/**
		 * Manual position within a discipline, lowest first. Set it only where the
		 * running order is an argument you are making; leave it off and the entry
		 * falls in behind the ordered ones by recency.
		 */
		order: z.number().int().optional(),
		/** Your part in it. "Sole engineer", "Tech lead, 4 engineers", etc. */
		role: z.string(),
		status: z.enum(['live', 'in development', 'archived', 'internal']),
		stack: z.array(z.string()).min(1),

		/** Omit either link when it does not exist. Never point them at a 404. */
		repoUrl: z.string().url().optional(),
		liveUrl: z.string().url().optional(),

		/**
		 * Set for work you cannot show. `note` is rendered verbatim in place of
		 * the missing links, so write the actual constraint: readers trust a
		 * specific "client contract, source stays private" far more than a badge.
		 */
		confidential: z
			.object({
				context: z.string(),
				note: z.string(),
			})
			.optional(),

		/**
		 * Datasheet-style key specs, shown on the detail page only — the homepage
		 * record stays severe. 2-4 reads best; more turns into noise.
		 */
		metrics: z
			.array(z.object({ label: z.string(), value: z.string() }))
			.max(4)
			.optional(),

		/** Pulled out of the manifest into an expanded entry on the homepage. */
		featured: z.boolean().default(false),
		draft: z.boolean().default(false),
	}),
});

export const collections = { projects };
