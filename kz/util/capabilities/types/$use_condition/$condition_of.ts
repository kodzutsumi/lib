import type { $Else } from '../$use_else/mod.ts';
import type { $Then } from '../$use_then/mod.ts';

/**
 * Represents a condition type with specified "then" and "else" branches.
 *
 * @template ThenType - The type for the "then" branch.
 * @template ElseType - The type for the "else" branch.
 */
export type $ConditionOf<
  ThenType extends unknown = unknown,
  ElseType extends unknown = unknown,
> = $Then<ThenType> & $Else<ElseType>;
