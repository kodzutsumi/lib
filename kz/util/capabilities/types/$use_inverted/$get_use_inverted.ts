import type { $UseInverted } from './$use_inverted.ts';

/**
 * Retrieves the {@linkcode $UseInverted} setting from the given settings type for the {@linkcode $UseInverted} capability. If the settings type does not explicitly specify the {@linkcode $UseInverted} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to retrieve the {@linkcode $UseInverted} setting.
 * @template Default - The default value to use if the {@linkcode $UseInverted} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseInverted} for the capability that this type retrieves the setting from.
 */
export type $GetUseInverted<$Settings, Default extends boolean = false> =
  $Settings extends $UseInverted<infer $AsInverted> ? $AsInverted : Default;
