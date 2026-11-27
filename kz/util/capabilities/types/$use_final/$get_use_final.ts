import type { $UseFinal } from './$use_final.ts';

/**
 * Retrieves the {@linkcode $UseFinal} setting from the given settings type for the {@linkcode $UseFinal} capability. If the settings type does not explicitly specify the {@linkcode $UseFinal} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to retrieve the {@linkcode $UseFinal} setting.
 * @template Default - The default value to use if the {@linkcode $UseFinal} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseFinal} for the capability that this type retrieves the setting from.
 */
export type $GetUseFinal<$Settings, Default extends boolean = false> =
  $Settings extends $UseFinal<infer $AsFinal> ? $AsFinal : Default;
