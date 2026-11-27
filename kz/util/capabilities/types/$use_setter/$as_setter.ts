import type { $UseSetter } from './$use_setter.ts';

/**
 * Represents a type that explicitly uses the setter setting for the {@linkcode $UseSetter} capability.
 *
 * @see {@linkcode $UseSetter} for the capability that this type represents.
 * @see {@linkcode $AsGetter} for the type that explicitly uses the getter setting for the {@linkcode $UseSetter} capability.
 */
export type $AsSetter = $UseSetter<true>;
