import type { $UseOptional } from './$use_optional.ts';

/**
 * Represents a type that explicitly uses the required setting for the {@linkcode $UseOptional} capability.
 *
 * @see {@linkcode $UseOptional} for the capability that this type represents.
 * @see {@linkcode $AsOptional} for the type that explicitly uses the optional setting for the {@linkcode $UseOptional} capability.
 */
export type $AsRequired = $UseOptional<false>;
