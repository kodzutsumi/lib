import type { $GetUseReversed } from './$get_use_reversed.ts';
import type { $UseReversed } from './$use_reversed.ts';

/**
 * Picks the {@linkcode $UseReversed} setting from the given settings type for the {@linkcode $UseReversed} capability. If the settings type does not explicitly specify the {@linkcode $UseReversed} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to pick the {@linkcode $UseReversed} setting.
 * @template Default - The default value to use if the {@linkcode $UseReversed} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseReversed} for the capability that this type picks the setting from.
 */
export type $PickUseReversed<$Settings, Default extends boolean = false> =
  $UseReversed<
    $GetUseReversed<$Settings, Default>
  >;
