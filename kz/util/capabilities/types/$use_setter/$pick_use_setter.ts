import type { $GetUseSetter } from './$get_use_setter.ts';
import type { $UseSetter } from './$use_setter.ts';

/**
 * Picks the {@linkcode $UseSetter} setting from the given settings type for the {@linkcode $UseSetter} capability. If the settings type does not explicitly specify the {@linkcode $UseSetter} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to pick the {@linkcode $UseSetter} setting.
 * @template Default - The default value to use if the {@linkcode $UseSetter} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseSetter} for the capability that this type picks the setting from.
 */
export type $PickUseSetter<$Settings, Default extends boolean = false> =
  $UseSetter<
    $GetUseSetter<$Settings, Default>
  >;
