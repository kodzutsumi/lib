import type { $UseFinal } from './$use_final.ts';

/**
 * Represents a type that explicitly does not require boolean finalization for the {@linkcode $UseFinal} capability.
 *
 * Using this setting in {@linkcode $Finalize} for the {@linkcode $AsTrueFinal} or {@linkcode $AsFalseFinal} will resolve to a `boolean` result.
 *
 * @see {@linkcode $UseFinal} for the capability that this type represents.
 * @see {@linkcode $AsFinal} for the type that explicitly requires boolean finalization for the {@linkcode $UseFinal} capability.
 */
export type $AsRunoff = $UseFinal<false>;
