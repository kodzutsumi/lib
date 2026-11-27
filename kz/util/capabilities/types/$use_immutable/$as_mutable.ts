import type { $UseImmutable } from './$use_immutable.ts';

/**
 * Represents a type that explicitly uses the mutable setting for the {@linkcode $UseImmutable} capability.
 *
 * @see {@linkcode $UseImmutable} for the capability that this type represents.
 * @see {@linkcode $AsImmutable} for the type that explicitly uses the immutable setting for the {@linkcode $UseImmutable} capability.
 */
export type $AsMutable = $UseImmutable<false>;
