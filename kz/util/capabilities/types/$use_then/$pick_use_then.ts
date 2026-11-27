import type { $GetUseThen } from './$get_use_then.ts';
import type { $UseThen } from './$use_then.ts';

/**
 * Picks the {@linkcode $UseThen} setting from the given settings type for the {@linkcode $UseThen} capability. If the settings type does not explicitly specify the {@linkcode $UseThen} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to pick the {@linkcode $UseThen} setting.
 * @template Default - The default value to use if the {@linkcode $UseThen} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseThen} for the capability that this type picks the setting from.
 */
export type $PickUseThen<$Settings, Default extends unknown = unknown> =
  $UseThen<
    $GetUseThen<$Settings, Default>
  >;
