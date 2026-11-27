import type { $UseExcluded } from './$use_excluded.ts';

/**
 * Represents a type that explicitly uses the inclusion setting for the {@linkcode $UseExcluded} capability.
 *
 * @see {@linkcode $UseExcluded} for the capability that this type represents.
 * @see {@linkcode $AsExcluded} for the type that explicitly uses the exclusion setting for the {@linkcode $UseExcluded} capability.
 */
export type $AsIncluded = $UseExcluded<false>;
