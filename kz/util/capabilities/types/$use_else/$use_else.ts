import type { $UseElseKeyString } from './$constants.ts';

/**
 * A capability consumer/provider supporting the "else" of a condition.
 *
 * When `ElseType` is set to `unknown`, it acts as a consumer supporting the the "Else" type of a condition, or as a provider specifying the "Else" type as `unknown`.
 *
 * @template ElseType - The type representing the "else" branch of a condition.
 *
 * @see {@linkcode $UseThen} for the complementary "then" capability.
 */
export type $UseElse<ElseType extends unknown = unknown> = {
  /**
   * The capability setting key for the {@linkcode $UseElse} capability.
   */
  [$UseElseKeyString]: ElseType;
};
