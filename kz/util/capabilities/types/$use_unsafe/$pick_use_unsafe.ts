import type { $GetUseUnsafe } from './$get_use_unsafe.ts';
import type { $UseUnsafe } from './$use_unsafe.ts';

/**
 * Picks the {@linkcode $UseUnsafe} setting from the given settings type for the {@linkcode $UseUnsafe} capability. If the settings type does not explicitly specify the {@linkcode $UseUnsafe} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to pick the {@linkcode $UseUnsafe} setting.
 * @template Default - The default value to use if the {@linkcode $UseUnsafe} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseUnsafe} for the capability that this type picks the setting from.
 */
export type $PickUseUnsafe<$Settings, Default extends boolean = false> =
  $UseUnsafe<
    $GetUseUnsafe<$Settings, Default>
  >;
