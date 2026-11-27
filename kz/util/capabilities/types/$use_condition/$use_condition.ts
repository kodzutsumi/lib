import type { $AsLoose, $AsStrict, $UseStrict } from '../$use_strict/mod.ts';
import type { $PickUseThen, $Then, $UseThen } from '../$use_then/mod.ts';
import type { $Else, $PickUseElse, $UseElse } from '../$use_else/mod.ts';
import type { $UseNullSetting } from '../$use_null_setting/mod.ts';

/**
 * A capability consumer/provider supporting the "then" and "else" branches of a condition.
 *
 * ## Capabilities
 * | Capability | Required? | Description |
 * |------------|-----------|-------------|
 * | `$UseStrict` | No | Indicates whether strictness (intersection) is enforced for the condition. |
 * | `$UseThen` | No | Indicates the "then" branch of the condition. |
 * | `$UseElse` | No | Indicates the "else" branch of the condition. |
 *
 * ### Defaults
 * | Capability | Default | Inferred? |
 * |------------|---------|-----------|
 * | `$UseStrict` | `$AsLoose` | Yes |
 * | `$UseThen` | `$Then<unknown>` | Yes |
 * | `$UseElse` | `$Else<unknown>` | Yes |
 *
 * > [!NOTE]
 * > ___Inferred?___ indicates the setting default is inferred if not present in the capability settings.
 *
 * ### Behavior matrix
 * | Name | `$UseStrict` | `$UseThen` | `$UseElse` |
 * |------|------------|-------------|-------------|
 * | __Default/inferred consumer__ | _inferred_ | _inferred_ | _inferred_ |
 * | __Default consumer__ |`$AsLoose` | _inferred_ | _inferred_ |
 * | __Constrained then consumer__ |`$AsLoose` | `$Then<ThenType>` | _inferred_ |
 * | __Constrained else consumer__ |`$AsLoose` | _inferred_ | `$Else<ElseType>` |
 * | __Constrained condition consumer__ | `$AsLoose` | `$Then<ThenType>` | `$Else<ElseType>` |
 * | __Required condition consumer__ | `$AsStrict` | _inferred_ | _inferred_ |
 * | __Required constrained then consumer__ | `$AsStrict` | `$Then<ThenType>` | _inferred_ |
 * | __Required constrained else consumer__ | `$AsStrict` | _inferred_ | `$Else<ElseType>` |
 * | __Required constrained condition consumer__ | `$AsStrict` | `$Then<ThenType>` | `$Else<ElseType>` |
 *
 * #### Default/inferred consumer
 * The conditional consumer will accept either or both the unconstrained "then" and "else" types.
 *
 * #### Default consumer
 * Same as __Default/inferred consumer__
 *
 * #### Constrained then consumer
 * The conditional consumer will accept either or both the "then" type constrained to `ThenType` and unconstrained "else" type.
 *
 * #### Constrained else consumer
 * The conditional consumer will accept either or both the unconstrained "then" type and the "else" type constrained to `ElseType`.
 *
 * #### Constrained condition consumer
 * The conditional consumer will accept either or both the "then" type constrained to `ThenType` and the "else" type constrained to `ElseType`.
 *
 * #### Required condition consumer
 * The conditional consumer will require both the unconstrained "then" and "else" type.
 *
 * #### Required constrained then consumer
 * The conditional consumer will require the "then" type constrained to `ThenType` and the unconstrained "else" type.
 *
 * #### Required constrained else consumer
 * The conditional consumer will require the unconstrained "then" type and the "else" type constrained to `ElseType`.
 *
 * #### Required constrained condition consumer
 * The conditional consumer will require both the "then" type constrained to `ThenType` and the "else" type constrained to `ElseType`.
 *
 * @example Optional conditions
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 * import type {
 *   $ConditionOf,
 *   $GetUseElse,
 *   $GetUseThen,
 *   $Then,
 *   $UseCondition,
 * } from '@kz/utils/capabilities';
 *
 * const IS_TRUE = true;
 *
 * type $Capabilities = $UseCondition<$Then<string>>;
 * type $Defaults = $ConditionOf<string>;
 *
 * type If<
 *   OperandA extends boolean,
 *   $Settings extends $Capabilities = $Defaults,
 * > = OperandA extends true ? $GetUseThen<$Settings>
 *   : $GetUseElse<$Settings>;
 *
 * assertTypeIs<
 *   If<true, $Then<string>>,
 *   string
 * >(IS_TRUE);
 *
 * // $Else<ElseType> defaults to `unknown`
 * assertTypeIs<
 *   If<false, $Then<string>>,
 *   unknown
 * >(IS_TRUE);
 * ```
 *
 * @example Required conditions
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 * import type {
 *   $AsStrict,
 *   $ConditionOf,
 *   $Else,
 *   $GetUseElse,
 *   $GetUseThen,
 *   $Then,
 *   $UseCondition,
 * } from '@kz/utils/capabilities';
 *
 * const IS_TRUE = true;
 *
 * type $Capabilities = $UseCondition<$Then<string> & $AsStrict>;
 * type $Defaults = $ConditionOf<string>;
 *
 * type If<
 *   OperandA extends boolean,
 *   $Settings extends $Capabilities = $Defaults,
 * > = OperandA extends true ? $GetUseThen<$Settings>
 *   : $GetUseElse<$Settings>;
 *
 * assertTypeIs<
 *   If<true, $Then<string> & $Else<number>>,
 *   string
 * >(IS_TRUE);
 *
 * assertTypeIs<
 *   If<false, $Then<string> & $Else<number>>,
 *   number
 * >(IS_TRUE);
 * ```
 * @template $Settings - The settings type that determines the behavior of the capability consumer/provider.
 *
 * @see {@linkcode $UseThen}
 * @see {@linkcode $Then}
 * @see {@linkcode $UseElse}
 * @see {@linkcode $Else}
 * @see {@linkcode $UseStrict}
 * @see {@linkcode $AsStrict}
 * @see {@linkcode $AsLoose}
 */
export type $UseCondition<
  $Settings extends $UseStrict | $UseThen | $UseElse | $UseNullSetting =
    & $AsLoose
    & $Then
    & $Else,
> = $Settings extends $AsStrict
  ? $PickUseThen<$Settings> & $PickUseElse<$Settings>
  : $PickUseThen<$Settings> | $PickUseElse<$Settings>;
