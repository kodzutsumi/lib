import type { $GetUseStrict } from './$get_use_strict.ts';
import type { $UseStrict } from './$use_strict.ts';

/**
 * Picks the {@linkcode $UseStrict} setting from the given settings type for the {@linkcode $UseStrict} capability. If the settings type does not explicitly specify the {@linkcode $UseStrict} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to pick the {@linkcode $UseStrict} setting.
 * @template Default - The default value to use if the {@linkcode $UseStrict} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseStrict} for the capability that this type picks the setting from.
 */
export type $PickUseStrict<$Settings, Default extends boolean = false> =
  $UseStrict<
    $GetUseStrict<$Settings, Default>
  >;
