import type { $UseStrict } from './$use_strict.ts';

/**
 * Retrieves the {@linkcode $UseStrict} setting from the given settings type for the {@linkcode $UseStrict} capability. If the settings type does not explicitly specify the {@linkcode $UseStrict} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to retrieve the {@linkcode $UseStrict} setting.
 * @template Default - The default value to use if the {@linkcode $UseStrict} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseStrict} for the capability that this type retrieves the setting from.
 */
export type $GetUseStrict<$Settings, Default extends boolean = false> =
  $Settings extends $UseStrict<infer $AsStrict> ? $AsStrict : Default;
