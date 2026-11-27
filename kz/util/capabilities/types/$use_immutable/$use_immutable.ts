import type { $UseImmutableKeyString } from './$constants.ts';

/**
 * A capability consumer/provider supporting mutability.
 *
 * When `AsImmutable` is set to `boolean`, it acts as a consumer supporting the the mutability of properties and other features of type-level programming.
 *
 * When `AsImmutable` is set to `true`, it indicates that immutability is enabled. When `AsImmutable` is set to `false`, it indicates that immutability is disabled.
 *
 * @example Immutable/mutable properties
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 * import type {
 *   $AsImmutable,
 *   $AsMutable,
 *   $UseImmutable,
 * } from '@kz/utils/capabilities';
 *
 * const IS_TRUE = true;
 *
 * type $Capabilities = $UseImmutable;
 * type $Defaults = $AsMutable;
 *
 * type WithObject<
 *   Type extends Record<PropertyKey, unknown>,
 *   $Settings extends $Capabilities = $Defaults,
 * > = $Settings extends $AsImmutable ? { readonly [Key in keyof Type]: Type[Key] }
 *   : { -readonly [Key in keyof Type]: Type[Key] };
 *
 * // Removes readonly modifiers from the properties of the object
 * assertTypeIs<
 *   WithObject<{
 *     readonly first: string;
 *     readonly last: string;
 *     readonly hired: Date;
 *   }>,
 *   { first: string; last: string; hired: Date }
 * >(IS_TRUE);
 *
 * // Adds readonly modifiers to the properties of the object
 * assertTypeIs<
 *   WithObject<{ first: string; last: string; hired: Date }, $AsImmutable>,
 *   {
 *     readonly first: string;
 *     readonly last: string;
 *     readonly hired: Date;
 *   }
 * >(IS_TRUE);
 * ```
 *
 * @template AsImmutable - A boolean indicating whether immutability is enabled.
 */
export type $UseImmutable<AsImmutable extends boolean = boolean> = {
  /**
   * The capability setting key for the {@linkcode $UseImmutable} capability.
   */
  [$UseImmutableKeyString]: AsImmutable;
};
