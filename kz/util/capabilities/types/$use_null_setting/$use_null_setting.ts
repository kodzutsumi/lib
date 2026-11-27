/**
 * A capability supporting explicitly null settings.
 *
 * This is useful in releasing explicit default settings to their inferred defaults, especially in cases where flag consumers have trinary logic and are handled by other capabilities.
 *
 * @example Forcing inferred default settings
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 * import type {
 *   $AsNullSetting,
 *   $AsStrict,
 *   $UseNullSetting,
 *   $UseStrict,
 * } from '@kz/utils/capabilities';
 *
 * const IS_TRUE = true;
 *
 * type $Capabilities = $UseStrict | $UseNullSetting;
 * type $Defaults = $AsStrict;
 *
 * type Join<
 *   TypeA,
 *   TypeB,
 *   $Settings extends $Capabilities = $Defaults,
 * > = $Settings extends $AsStrict ? TypeA & TypeB : TypeA | TypeB;
 *
 * // Joined with intersection
 * assertTypeIs<
 *   Join<{ hello: string }, { world: number }>,
 *   { hello: string; world: number }
 * >(IS_TRUE);
 *
 * // Joined with union by forcing inferred default
 * assertTypeIs<
 *   Join<{ hello: string }, { world: number }, $AsNullSetting>,
 *   { hello: string } | { world: number }
 * >(IS_TRUE);
 * ```
 */
export type $UseNullSetting = Record<never, never>;
