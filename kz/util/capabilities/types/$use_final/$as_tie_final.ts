import type { $UseFinal } from './$use_final.ts';

/**
 * Represents a type that explicitly uses the "tie" setting for the {@linkcode $UseFinal} capability.
 *
 * This setting will resolve to `boolean` during finalization ({@linkcode $UseFinal}).
 *
 * @see {@linkcode $UseFinal} for the capability that this type represents.
 * @see {@linkcode $AsTrueFinal} for the type that explicitly uses the "mostly true" setting for the {@linkcode $UseFinal} capability.
 * @see {@linkcode $AsFalseFinal} for the type that explicitly uses the "mostly false" setting for the {@linkcode $UseFinal} capability.
 */
export type $AsTieFinal = $UseFinal<boolean>;
