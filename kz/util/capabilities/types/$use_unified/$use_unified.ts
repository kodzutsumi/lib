import type { $UseUnifiedKeyString } from './$constants.ts';

/**
 * A capability consumer/provider supporting unification or distribution.
 *
 * When `AsUnified` is `boolean`, it acts as a consumer supporting unification or distribution in comparison of types and other features of type-level programming.
 *
 * When `AsUnified` is `true`, it indicates that unification is enabled. When `AsUnified` is `false`, it indicates that unification is disabled
 *
 * @example Unified/distributed types
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 * import type {
 *   $AsDistributed,
 *   $AsUnified,
 *   $UseUnified,
 * } from '@kz/utils/capabilities';
 *
 * const IS_TRUE = true;
 *
 * type $Capabilities = $UseUnified;
 * type $Defaults = $AsDistributed;
 *
 * type Extends<
 *   Type,
 *   TargetType,
 *   $Settings extends $Capabilities = $Defaults,
 * > = $Settings extends $AsUnified
 *   ? [Type, TargetType] extends [TargetType, Type] ? true
 *   : false
 *   : Type extends TargetType ? true
 *   : false;
 *
 * // Loose comparison
 * assertTypeIs<
 *   Extends<string, PropertyKey>,
 *   true
 * >(IS_TRUE);
 *
 * // Strict comparison
 * assertTypeIs<
 *   Extends<string, PropertyKey, $AsUnified>,
 *   false
 * >(IS_TRUE);
 * ```
 *
 * @template AsUnified - A boolean indicating whether unification is enabled.
 */
export type $UseUnified<AsUnified extends boolean = boolean> = {
  /**
   * The capability setting key for the {@linkcode $UseUnified} capability.
   */
  [$UseUnifiedKeyString]: AsUnified;
};
