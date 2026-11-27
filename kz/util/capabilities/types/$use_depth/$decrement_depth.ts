import type { $AsDeep } from './$as_deep.ts';
import type { $AsShallow } from './$as_shallow.ts';
import type { $UseDepthKey } from './$constants.ts';
import type { $LevelOf } from './$level_of.ts';
import type { $UseDepth } from './$use_depth.ts';
import type { _DepthGauge } from './_depth_gauge.ts';

/**
 * Decrements the depth of the given {@linkcode $UseDepth} setting.
 *
 * @template $Settings - The settings type whose depth is to be decremented.
 */
export type $DecrementDepth<$Settings> = $Settings extends $AsDeep
  ? $LevelOf<9> & Omit<$Settings, $UseDepthKey>
  : $Settings extends $AsShallow ? $Settings
  : $Settings extends $LevelOf<infer Depth> ?
      & $UseDepth<Depth extends 1 ? false : _DepthGauge[Depth]>
      & Omit<$Settings, $UseDepthKey>
  : $AsShallow & Omit<$Settings, $UseDepthKey>;
