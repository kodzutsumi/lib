import type { $UseStrict } from './$use_strict.ts';

/**
 * Represents a type that explicitly uses the loose setting for the {@linkcode $UseStrict} capability.
 *
 * @see {@linkcode $UseStrict} for the capability that this type represents.
 * @see {@linkcode $AsStrict} for the type that explicitly uses the strict setting for the {@linkcode $UseStrict} capability.
 */
export type $AsLoose = $UseStrict<false>;
