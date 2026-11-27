import type { $UseElse } from './$use_else.ts';

/**
 * Represents a type that explicitly set the "else" type for the {@linkcode $UseElse} capability.
 *
 * @see {@linkcode $UseElse} for the capability that this type represents.
 */
export type $Else<ElseType extends unknown = unknown> = $UseElse<ElseType>;
