import type { $UseElse } from './$use_else.ts';

/**
 * Retrieves the {@linkcode $UseElse} setting from the given settings type for the {@linkcode $UseElse} capability. If the settings type does not explicitly specify the {@linkcode $UseElse} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to retrieve the {@linkcode $UseElse} setting.
 * @template Default - The default value to use if the {@linkcode $UseElse} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseElse} for the capability that this type retrieves the setting from.
 */
export type $GetUseElse<$Settings, Default extends unknown = unknown> =
  $Settings extends $UseElse<infer $ElseType> ? $ElseType : Default;
