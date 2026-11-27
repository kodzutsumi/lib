import type { $UseFinalKeyString } from './$constants.ts';

/**
 * A capability consumer/provider supporting boolean finalization.
 *
 * Boolean finalization is a mechanism to resolve general `boolean` types to either `true` or `false` based on the finalization setting. It is commonly used to resolve a matrix of boolean values that would result in a `boolean` type when unified.
 *
 * The finalization setting determines how boolean values are resolved in this context. By specifying a result is mostly `true` or `false`, finalization settings helps to resolve the general `boolean` type to a more specific value.
 *
 * @example Finalizing boolean values
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 * import type {
 *   $AsFalseFinal,
 *   $AsFinal,
 *   $AsRunoff,
 *   $AsTrueFinal,
 *   $Finalize,
 *   $UseFinal,
 * } from '@kz/utils/capabilities';
 *
 * const IS_TRUE = true;
 *
 * type LikedColors = {
 *   blue: true;
 *   red: true;
 *   yellow: false;
 *   green: boolean; // blue (t) and yellow (f)
 *   orange: boolean; // red (t) and yellow (f)
 *   purple: true; // blue (t) and red (t)
 *   chartreuse: $AsFalseFinal; // orange (t/f) and yellow (f)
 *   mauve: $AsTrueFinal; // purple (t/t) and yellow (f)
 * };
 *
 * type $Capabilities = $UseFinal;
 * type $Defaults = $AsRunoff;
 *
 * type Likes<
 *   Color extends keyof LikedColors,
 *   $Settings extends $Capabilities = $Defaults,
 * > = $Finalize<LikedColors[Color], $Settings>;
 *
 * // Mixed about orange
 * assertTypeIs<Likes<'orange'>, boolean>(IS_TRUE);
 *
 * // Overall mixed about chartreuse
 * assertTypeIs<Likes<'chartreuse'>, boolean>(IS_TRUE);
 *
 * // But when finalized, chartreuse is false
 * assertTypeIs<Likes<'chartreuse', $AsFinal>, false>(IS_TRUE);
 * ```
 *
 * @template AsFinal - A boolean indicating whether safety is enabled.
 */
export type $UseFinal<AsFinal extends boolean = boolean> = {
  /**
   * The capability setting key for the {@linkcode $UseFinal} capability.
   */
  [$UseFinalKeyString]: AsFinal;
};
