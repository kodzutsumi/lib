import type { $UseOptionalKeyString } from './$constants.ts';

/**
 * A capability consumer/provider supporting optionality.
 *
 * When `AsOptional` is set to `boolean`, it acts as a consumer supporting the optionality of types, properties, and other features of type-level programming.
 *
 * When `AsOptional` is set to `true`, it indicates that optional is enabled. When `AsOptional` is set to `false`, it indicates that optional is disabled.
 *
 * @example Optional/required properties
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 * import type {
 *   $AsOptional,
 *   $AsRequired,
 *   $UseOptional,
 * } from '@kz/utils/capabilities';
 *
 * const IS_TRUE = true;
 *
 * type $Capabilities = $UseOptional;
 * type $Defaults = $AsRequired;
 *
 * type WithObject<
 *   Type extends Record<PropertyKey, unknown>,
 *   $Settings extends $Capabilities = $Defaults,
 * > = $Settings extends $AsOptional ? {
 *     [Key in keyof Type]?: Type[Key];
 *   }
 *   : {
 *     [Key in keyof Type]-?: Type[Key];
 *   };
 *
 * // Make all properties required by default
 * assertTypeIs<
 *   WithObject<{ hello?: string; world?: number }>,
 *   { hello: string; world: number }
 * >(IS_TRUE);
 *
 * // Make all properties optional when $AsOptional is used
 * assertTypeIs<
 *   WithObject<{ hello: string; world: number }, $AsOptional>,
 *   { hello?: string; world?: number }
 * >(IS_TRUE);
 * ```
 *
 * @template AsOptional - A boolean indicating whether optionality is enabled.
 */
export type $UseOptional<AsOptional extends boolean = boolean> = {
  /**
   * The capability setting key for the {@linkcode $UseOptional} capability.
   */
  [$UseOptionalKeyString]: AsOptional;
};
