import type { $GetUseUnified } from './$get_use_unified.ts';
import type { $UseUnified } from './$use_unified.ts';

/**
 * Picks the {@linkcode $UseUnified} setting from the given settings type for the {@linkcode $UseUnified} capability. If the settings type does not explicitly specify the {@linkcode $UseUnified} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to pick the {@linkcode $UseUnified} setting.
 * @template Default - The default value to use if the {@linkcode $UseUnified} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseUnified} for the capability that this type picks the setting from.
 */
export type $PickUseUnified<$Settings, Default extends boolean = false> =
  $UseUnified<
    $GetUseUnified<$Settings, Default>
  >;
