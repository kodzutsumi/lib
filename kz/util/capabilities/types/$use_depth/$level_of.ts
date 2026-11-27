import type { $DepthLevel } from './$depth_level.ts';
import type { $UseDepth } from './$use_depth.ts';

/**
 * Represents a type that explicitly uses a set depth for the {@linkcode $UseDepth} capability.
 *
 * @template Depth - The specific depth level to be used for the {@linkcode $UseDepth} capability.
 *
 * @see {@linkcode $UseDepth} for the capability that this type represents.
 * @see {@linkcode $AsShallow} for the type that explicitly uses the shallow setting for the {@linkcode $UseDepth} capability.
 * @see {@linkcode $AsDeep} for the type that explicitly uses the deep setting for the {@linkcode $UseDepth} capability.
 */
export type $LevelOf<Depth extends $DepthLevel> = $UseDepth<Depth>;
