import type { $UseOptional } from './$use_optional.ts';

/**
 * Retrieves the {@linkcode $UseOptional} setting from the given settings type for the {@linkcode $UseOptional} capability. If the settings type does not explicitly specify the {@linkcode $UseOptional} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to retrieve the {@linkcode $UseOptional} setting.
 * @template Default - The default value to use if the {@linkcode $UseOptional} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseOptional} for the capability that this type retrieves the setting from.
 */
export type $GetUseOptional<$Settings, Default extends boolean = false> =
  $Settings extends $UseOptional<infer $AsOptional> ? $AsOptional : Default;
