import type { $UseFinal } from './$use_final.ts';

/**
 * Represents a type that explicitly requires boolean finalization for the {@linkcode $UseFinal} capability.
 *
 * Using this setting in {@linkcode $Finalize} for the {@linkcode $AsTrueFinal} or {@linkcode $AsFalseFinal} will resolve to a `true` or `false` result, respectively. {@linkcode $AsTieFinal} will resolve to a `boolean` result.
 *
 * @see {@linkcode $UseFinal} for the capability that this type represents.
 * @see {@linkcode $AsRunoff} for the type that explicitly uses the "runoff" setting for the {@linkcode $UseFinal} capability.
 */
export type $AsFinal = $UseFinal<true>;
