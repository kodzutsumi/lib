import type { $AsCondition, $UseCondition } from '../$use_condition/mod.ts';
import type { $GetUseThen } from '../$use_then/mod.ts';
import type { $GetUseElse } from '../$use_else/mod.ts';

import type { $AsNullSetting } from './$as_null_setting.ts';

/**
 * Determines whether the given settings are explicitly null.
 *
 * @template $Settings - The settings to check.
 * @template $Condition - The condition to use for determining the result.
 */
export type $IsNullSetting<
  $Settings,
  $Condition extends $UseCondition = $AsCondition,
> = [$Settings, $AsNullSetting] extends [$AsNullSetting, $Settings]
  ? $GetUseThen<$Condition, true>
  : $GetUseElse<$Condition, false>;
