import type { $UseUnified } from './$use_unified.ts';

/**
 * Represents a type that explicitly uses the unified setting for the {@linkcode $UseUnified} capability.
 *
 * @see {@linkcode $UseUnified} for the capability that this type represents.
 * @see {@linkcode $AsLoose} for the type that explicitly uses the distributed setting for the {@linkcode $UseUnified} capability.
 */
export type $AsUnified = $UseUnified<true>;
