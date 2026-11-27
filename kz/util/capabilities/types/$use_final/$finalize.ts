import type { $AsFinal } from './$as_final.ts';
import type { $AsRunoff } from './$as_runoff.ts';
import type { $UseFinal } from './$use_final.ts';

/**
 * Finalizes the given operand based on the specified {@linkcode $UseFinal} settings.
 *
 * For boolean operands and {@linkcode $AsTieFinal}, the finalization will resolve to the original operand type. For {@linkcode $AsTrueFinal} and {@linkcode $AsFalseFinal}, the finalization will resolve to the corresponding boolean value, if {@linkcode $AsFinal} is used. Otherwise, the finalization will resolve to a `boolean` type.
 *
 * @template Operand - The type of the operand to be finalized.
 * @template $Settings - The settings type from which to pick the {@linkcode $UseFinal} setting.
 */
export type $Finalize<
  Operand extends boolean | $UseFinal,
  $Settings extends $UseFinal = $AsRunoff,
> = Operand extends $UseFinal<infer Value> ? $Settings extends $AsFinal ? Value
  : boolean
  : Operand;
