import type { $UseDepth } from './$use_depth.ts';
import type { $DepthValue } from './$depth_value.ts';

/**
 * Retrieves the {@linkcode $UseDepth} setting from the given settings type for the {@linkcode $UseDepth} capability. If the settings type does not explicitly specify the {@linkcode $UseDepth} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to retrieve the {@linkcode $UseDepth} setting.
 * @template Default - The default value to use if the {@linkcode $UseDepth} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseDepth} for the capability that this type retrieves the setting from.
 */
export type $GetUseDepth<$Settings, Default extends $DepthValue = false> =
  $Settings extends $UseDepth<infer $Depth> ? $Depth : Default;
