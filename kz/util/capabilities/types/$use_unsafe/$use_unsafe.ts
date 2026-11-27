import type { $UseUnsafeKeyString } from './$constants.ts';

/**
 * A capability consumer/provider supporting type safety.
 *
 * When `AsUnsafe` is `boolean`, it acts as a consumer supporting type safety for types and other features of type-level programming.
 *
 * When `AsUnsafe` is `true`, it indicates that type safety is disabled. When `AsUnsafe` is `false`, it indicates that type safety is enabled.
 *
 * > [!NOTE]
 * > This is generally for boolean values, specifically the handling of `boolean`. A boolean value that is not explicitly `true` is considered `false`, so a "half-truth" (`true | false`) is treated as `false`. With `AsUnsafe` set to `true`, type safety is disabled, so `boolean` is treated as `true`.
 *
 * @example Safe/unsafe comparison
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 * import type { $AsSafe, $AsUnsafe, $UseUnsafe } from '@kz/utils/capabilities';
 *
 * const IS_TRUE = true;
 *
 * type $Capabilities = $UseUnsafe;
 * type $Defaults = $AsSafe;
 *
 * type And<
 *   OperandA extends boolean,
 *   OperandB extends boolean,
 *   $Settings extends $Capabilities = $Defaults,
 * > = $Settings extends $AsUnsafe
 *   ? [boolean, boolean] extends [OperandA, OperandB] ? true
 *   : [OperandA, OperandB] extends [true, boolean] ? true
 *   : false
 *   : [OperandA, OperandB] extends [true, true] ? true
 *   : false;
 *
 * // Safe comparison
 * assertTypeIs<
 *   And<true, boolean>,
 *   false
 * >(IS_TRUE);
 *
 * // Unsafe comparison
 * assertTypeIs<
 *   And<true, boolean, $AsUnsafe>,
 *   true
 * >(IS_TRUE);
 * ```
 * @template AsUnsafe - A boolean indicating whether safety is enabled.
 */
export type $UseUnsafe<AsUnsafe extends boolean = boolean> = {
  /**
   * The capability setting key for the {@linkcode $UseUnsafe} capability.
   */
  [$UseUnsafeKeyString]: AsUnsafe;
};
