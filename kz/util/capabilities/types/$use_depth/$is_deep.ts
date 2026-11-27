import type { $AsCondition, $UseCondition } from '../$use_condition/mod.ts';
import type { $GetUseElse } from '../$use_else/mod.ts';
import type { $GetUseThen } from '../$use_then/mod.ts';

import type { $AsDeep } from './$as_deep.ts';
import type { $DepthValue } from './$depth_value.ts';
import type { $LevelOf } from './$level_of.ts';

/**
 * Determines if a given capability set represents a "deep" capability setting.
 *
 * A "deep" capability setting is a {@linkcode $AsDeep} or a {@linkcode $LevelOf}.
 *
 * @template $Settings - The settings to check.
 * @template $Condition - The condition to use for determining the result.
 */
export type $IsDeep<
  $Settings,
  $Condition extends $UseCondition = $AsCondition,
> = $Settings extends $AsDeep ? $GetUseThen<$Condition, true>
  : $Settings extends $LevelOf<infer Depth>
    ? Depth extends $DepthValue ? $GetUseThen<$Condition, true>
    : $GetUseElse<$Condition, false>
  : $GetUseElse<$Condition, false>;
