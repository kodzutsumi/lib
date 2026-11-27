import type { $UseThen } from './$use_then.ts';

/**
 * Represents a type that explicitly set the "then" type for the {@linkcode $UseThen} capability.
 *
 * @see {@linkcode $UseThen} for the capability that this type represents.
 */
export type $Then<ThenType extends unknown = unknown> = $UseThen<ThenType>;
