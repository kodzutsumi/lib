import type { $UseReversed } from './$use_reversed.ts';

/**
 * Retrieves the {@linkcode $UseReversed} setting from the given settings type for the {@linkcode $UseReversed} capability. If the settings type does not explicitly specify the {@linkcode $UseReversed} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to retrieve the {@linkcode $UseReversed} setting.
 * @template Default - The default value to use if the {@linkcode $UseReversed} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseReversed} for the capability that this type retrieves the setting from.
 */
export type $GetUseReversed<$Settings, Default extends boolean = false> =
  $Settings extends $UseReversed<infer $AsReversed> ? $AsReversed : Default;
