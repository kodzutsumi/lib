import type { $UseUnsafe } from './$use_unsafe.ts';

/**
 * Retrieves the {@linkcode $UseUnsafe} setting from the given settings type for the {@linkcode $UseUnsafe} capability. If the settings type does not explicitly specify the {@linkcode $UseUnsafe} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to retrieve the {@linkcode $UseUnsafe} setting.
 * @template Default - The default value to use if the {@linkcode $UseUnsafe} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseUnsafe} for the capability that this type retrieves the setting from.
 */
export type $GetUseUnsafe<$Settings, Default extends boolean = false> =
  $Settings extends $UseUnsafe<infer $AsUnsafe> ? $AsUnsafe : Default;
