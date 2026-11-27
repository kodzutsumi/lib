import type { $UseInverted } from './$use_inverted.ts';

/**
 * Represents a type that explicitly uses the initial boolean for the {@linkcode $UseInverted} capability.
 *
 * @see {@linkcode $UseInverted} for the capability that this type represents.
 * @see {@linkcode $AsInverted} for the type that explicitly uses the inverted setting for the {@linkcode $UseInverted} capability.
 */
export type $AsInitial = $UseInverted<false>;
