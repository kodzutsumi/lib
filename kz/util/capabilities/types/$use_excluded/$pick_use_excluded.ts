import type { $GetUseExcluded } from './$get_use_excluded.ts';
import type { $UseExcluded } from './$use_excluded.ts';

/**
 * Picks the {@linkcode $UseExcluded} setting from the given settings type for the {@linkcode $UseExcluded} capability. If the settings type does not explicitly specify the {@linkcode $UseExcluded} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to pick the {@linkcode $UseExcluded} setting.
 * @template Default - The default value to use if the {@linkcode $UseExcluded} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseExcluded} for the capability that this type picks the setting from.
 */
export type $PickUseExcluded<$Settings, Default extends boolean = false> =
  $UseExcluded<
    $GetUseExcluded<$Settings, Default>
  >;
