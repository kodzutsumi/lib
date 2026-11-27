import type { $UseInvertedKeyString } from './$constants.ts';

/**
 * A capability consumer/provider supporting inversion.
 *
 * When `AsInverted` is set to `boolean`, it acts as a consumer supporting the inversion of types and other features of type-level programming.
 *
 * When `AsInverted` is set to `true`, it indicates that inversion is enabled. When `AsInverted` is set to `false`, it indicates that inversion is disabled.
 *
 * ## Inversion and reversal
 *
 * Inversion typically refers to flipping the logical or structural aspects of types, such as converting a type to its opposite or negating certain conditions.
 *
 * Reversal can be thought of as inverting the order or direction of certain aspects of types or properties. For example, reversing a tuple type would result in a tuple with the elements in the opposite order.
 *
 * While inversion deals with logical or structural negation, reversal deals with order.
 *
 * @example Inverting/retaining boolean values
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 * import type {
 *   $AsInitial,
 *   $AsInverted,
 *   $UseInverted,
 * } from '@kz/utils/capabilities';
 *
 * const IS_TRUE = true;
 *
 * type $Capabilities = $UseInverted;
 * type $Defaults = $AsInitial;
 *
 * type If<
 *   Type extends boolean,
 *   $Settings extends $Capabilities = $Defaults,
 * > = Type extends true ? $Settings extends $AsInverted ? false
 *   : true
 *   : false;
 *
 * // Retains the initial boolean value
 * assertTypeIs<If<true>, true>(IS_TRUE);
 *
 * // Inverts the boolean value based on the settings
 * assertTypeIs<If<true, $AsInverted>, false>(IS_TRUE);
 * ```
 *
 * @template AsInverted - A boolean indicating whether inversion is enabled.
 */
export type $UseInverted<AsInverted extends boolean = boolean> = {
  /**
   * The capability setting key for the {@linkcode $UseInverted} capability.
   */
  [$UseInvertedKeyString]: AsInverted;
};
