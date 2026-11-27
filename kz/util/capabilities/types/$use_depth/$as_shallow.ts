import type { $UseDepth } from './$use_depth.ts';

/**
 * Represents a type that explicitly uses the shallow setting for the {@linkcode $UseDepth} capability.
 *
 * @see {@linkcode $UseDepth} for the capability that this type represents.
 * @see {@linkcode $AsDeep} for the type that explicitly uses the deep setting for the {@linkcode $UseDepth} capability.
 * @see {@linkcode $LevelOf} for the type that represents a set depth for the {@linkcode $UseDepth} capability.
 */
export type $AsShallow = $UseDepth<false>;
