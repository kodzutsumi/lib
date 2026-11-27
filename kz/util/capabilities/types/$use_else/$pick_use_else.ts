import type { $GetUseElse } from './$get_use_else.ts';
import type { $UseElse } from './$use_else.ts';

/**
 * Picks the {@linkcode $UseElse} setting from the given settings type for the {@linkcode $UseElse} capability. If the settings type does not explicitly specify the {@linkcode $UseElse} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to pick the {@linkcode $UseElse} setting.
 * @template Default - The default value to use if the {@linkcode $UseElse} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseElse} for the capability that this type picks the setting from.
 */
export type $PickUseElse<$Settings, Default extends unknown = unknown> =
  $UseElse<
    $GetUseElse<$Settings, Default>
  >;
