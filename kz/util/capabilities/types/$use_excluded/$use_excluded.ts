import type { $UseExcludedKeyString } from './$constants.ts';

/**
 * A capability consumer/provider supporting inclusion and exclusion.
 *
 * When `AsExcluded` is set to `boolean`, it acts as a consumer supporting the the inclusion or exclusion of types, properties, and other features of type-level programming.
 *
 * When `AsExcluded` is set to `true`, it indicates that exclusion is enabled. When `AsExcluded` is set to `false`, it indicates that exclusion is disabled.
 *
 * @example Including/excluding types
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 * import type {
 *   $AsExcluded,
 *   $AsIncluded,
 *   $UseExcluded,
 * } from '@kz/utils/capabilities';
 *
 * const IS_TRUE = true;
 *
 * type $Capabilities = $UseExcluded;
 * type $Defaults = $AsIncluded;
 *
 * type WithString<
 *   Type,
 *   $Settings extends $Capabilities = $Defaults,
 * > = $Settings extends $AsExcluded
 *   ? Exclude<Type, string>
 *   : Type | string;
 *
 * // Includes `string` with `number | symbol`, making it a `PropertyKey`
 * assertTypeIs<WithString<number | symbol>, PropertyKey>(IS_TRUE);
 *
 * // Excludes `string` from `PropertyKey`, resulting in `number | symbol`
 * assertTypeIs<WithString<PropertyKey, $AsExcluded>, number | symbol>(IS_TRUE);
 * ```
 *
 * @template AsExcluded - A boolean indicating whether exclusion is enabled.
 */
export type $UseExcluded<AsExcluded extends boolean = boolean> = {
  /**
   * The capability setting key for the {@linkcode $UseExcluded} capability.
   */
  [$UseExcludedKeyString]: AsExcluded;
};
