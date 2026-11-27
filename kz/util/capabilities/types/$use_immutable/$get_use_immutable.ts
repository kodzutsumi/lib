import type { $UseImmutable } from './$use_immutable.ts';

/**
 * Retrieves the {@linkcode $UseImmutable} setting from the given settings type for the {@linkcode $UseImmutable} capability. If the settings type does not explicitly specify the {@linkcode $UseImmutable} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to retrieve the {@linkcode $UseImmutable} setting.
 * @template Default - The default value to use if the {@linkcode $UseImmutable} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseImmutable} for the capability that this type retrieves the setting from.
 */
export type $GetUseImmutable<$Settings, Default extends boolean = false> =
  $Settings extends $UseImmutable<infer $AsImmutable> ? $AsImmutable : Default;
