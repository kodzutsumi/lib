import type { $UseSetterKeyString } from './$constants.ts';

/**
 * A capability consumer/provider supporting getting or setting types or properties.
 *
 * When `AsSetter` is set to `boolean`, it acts as a consumer supporting the getting or setting of types, properties, and other features of type-level development.
 *
 * When `AsSetter` is set to `true`, it indicates that setting features is enabled. When `AsSetter` is set to `false`, it indicates that getting features is enabled.
 *
 * @example Getting or setting property types
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 * import type { $AsGetter, $AsSetter, $UseSetter } from '@kz/utils/capabilities';
 *
 * const IS_TRUE = true;
 *
 * type $Capabilities = $UseSetter;
 * type $Defaults = $AsGetter;
 *
 * type Access<
 *   Type extends Record<PropertyKey, unknown>,
 *   TargetType,
 *   $Settings extends $Capabilities = $Defaults,
 * > = $Settings extends $AsSetter ? {
 *     [Key in keyof Type]: TargetType;
 *   }
 *   : {
 *     [K in keyof Type as Type[K] extends TargetType ? K : never]: Type[K];
 *   };
 *
 * // Get properties that are strings
 * assertTypeIs<
 *   Access<{ hello: string; world: number }, string>,
 *   { hello: string }
 * >(IS_TRUE);
 *
 * // Set all properties to string
 * assertTypeIs<
 *   Access<{ hello: string; world: number }, string, $AsSetter>,
 *   { hello: string; world: string }
 * >(IS_TRUE);
 * ```
 * @template AsSetter - A boolean indicating whether setting features is enabled.
 */
export type $UseSetter<AsSetter extends boolean = boolean> = {
  /**
   * The capability setting key for the {@linkcode $UseSetter} capability.
   */
  [$UseSetterKeyString]: AsSetter;
};
