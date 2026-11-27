import type { $UseInverted } from './$use_inverted.ts';

/**
 * Represents a type that explicitly uses the inverted setting for the {@linkcode $UseInverted} capability.
 *
 * @see {@linkcode $UseInverted} for the capability that this type represents.
 * @see {@linkcode $AsInitial} for the type that explicitly uses the initial setting for the {@linkcode $UseInverted} capability.
 */
export type $AsInverted = $UseInverted<true>;
