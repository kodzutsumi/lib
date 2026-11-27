import type { $UseThenKeyString } from './$constants.ts';

/**
 * A capability consumer/provider supporting the "then" of a condition.
 *
 * When `ThenType` is set to `unknown`, it acts as a consumer supporting the the "then" type of a condition, or as a provider specifying the "then" type as `unknown`.
 *
 * @template ThenType - The type representing the "then" branch of a condition.
 *
 * @see {@linkcode $UseElse} for the complementary "else" capability.
 */
export type $UseThen<ThenType extends unknown = unknown> = {
  /**
   * The capability setting key for the {@linkcode $UseThen} capability.
   */
  [$UseThenKeyString]: ThenType;
};
