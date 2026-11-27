import type { $GetUseOptional } from './$get_use_optional.ts';
import type { $UseOptional } from './$use_optional.ts';

/**
 * Picks the {@linkcode $UseOptional} setting from the given settings type for the {@linkcode $UseOptional} capability. If the settings type does not explicitly specify the {@linkcode $UseOptional} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to pick the {@linkcode $UseOptional} setting.
 * @template Default - The default value to use if the {@linkcode $UseOptional} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseOptional} for the capability that this type picks the setting from.
 */
export type $PickUseOptional<$Settings, Default extends boolean = false> =
  $UseOptional<
    $GetUseOptional<$Settings, Default>
  >;
