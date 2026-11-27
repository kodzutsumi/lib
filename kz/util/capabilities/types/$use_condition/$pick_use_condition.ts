import type {
  $AsCondition,
  $PickUseThen,
  $UseCondition,
} from '@kz/utils/capabilities';
import type { $GetUseElse, $PickUseElse } from '../$use_else/mod.ts';
import type { $GetUseThen } from '../$use_then/mod.ts';
import type { $UseNullSetting } from '../$use_null_setting/mod.ts';

/**
 * Picks the {@linkcode $UseThen} and {@linkcode $UseElse} settings from the given settings type for the respective capabilities. If the settings type does not explicitly specify these settings, the default values are used.
 *
 * @template $Settings - The settings type from which to pick the {@linkcode $UseThen} and {@linkcode $UseElse} settings.
 * @template $DefaultSettings - The default settings type to use if the respective settings are not specified in `$Settings`.
 */
export type $PickUseCondition<
  $Settings,
  $DefaultSettings extends $UseCondition | $UseNullSetting = $AsCondition,
> =
  & $PickUseThen<$Settings, $GetUseThen<$DefaultSettings, true>>
  & $PickUseElse<$Settings, $GetUseElse<$DefaultSettings, false>>;
