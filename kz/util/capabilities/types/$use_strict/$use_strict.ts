import type { $UseStrictKeyString } from './$constants.ts';

/**
 * A capability consumer/provider supporting strictness.
 *
 * When `AsStrict` is `boolean`, it acts as a consumer supporting strictness in comparison of types and other features of type-level programming.
 *
 * When `AsStrict` is `true`, it indicates that strictness is enabled. When `AsStrict` is `false`, it indicates that strictness is disabled.
 *
 * @example Strict comparison
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 * import type { $AsLoose, $AsStrict, $UseStrict } from '@kz/utils/capabilities';
 *
 * const IS_TRUE = true;
 *
 * type $Capabilities = $UseStrict;
 * type $Defaults = $AsLoose;
 *
 * type Extends<
 *   Type,
 *   TargetType,
 *   $Settings extends $Capabilities = $Defaults,
 * > = $Settings extends $AsStrict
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
 *   Extends<string, PropertyKey, $AsStrict>,
 *   false
 * >(IS_TRUE);
 * ```
 *
 * @template AsStrict - A boolean indicating whether strictness is enabled.
 */
export type $UseStrict<AsStrict extends boolean = boolean> = {
  /**
   * The capability setting key for the {@linkcode $UseStrict} capability.
   */
  [$UseStrictKeyString]: AsStrict;
};
