import type { $UseExcluded } from './$use_excluded.ts';

/**
 * Retrieves the {@linkcode $UseExcluded} setting from the given settings type for the {@linkcode $UseExcluded} capability. If the settings type does not explicitly specify the {@linkcode $UseExcluded} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to retrieve the {@linkcode $UseExcluded} setting.
 * @template Default - The default value to use if the {@linkcode $UseExcluded} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseExcluded} for the capability that this type retrieves the setting from.
 */
export type $GetUseExcluded<$Settings, Default extends boolean = false> =
  $Settings extends $UseExcluded<infer $AsExcluded> ? $AsExcluded : Default;
