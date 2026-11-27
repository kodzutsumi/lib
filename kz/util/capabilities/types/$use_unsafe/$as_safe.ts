import type { $UseUnsafe } from './$use_unsafe.ts';

/**
 * Represents a type that explicitly uses the safe setting for the {@linkcode $UseUnsafe} capability.
 *
 * @see {@linkcode $UseUnsafe} for the capability that this type represents.
 * @see {@linkcode $AsUnsafe} for the type that explicitly uses the unsafe setting for the {@linkcode $UseUnsafe} capability.
 */
export type $AsSafe = $UseUnsafe<false>;
