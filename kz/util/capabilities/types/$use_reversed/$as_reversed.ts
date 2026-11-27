import type { $UseReversed } from './$use_reversed.ts';

/**
 * Represents a type that explicitly uses the reversed setting for the {@linkcode $UseReversed} capability.
 *
 * @see {@linkcode $UseReversed} for the capability that this type represents.
 * @see {@linkcode $AsForward} for the type that explicitly uses the forward setting for the {@linkcode $UseReversed} capability.
 */
export type $AsReversed = $UseReversed<true>;
