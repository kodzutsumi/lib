import type { $UseReversedKeyString } from './$constants.ts';

/**
 * A capability consumer/provider supporting reversal.
 *
 * When `AsReversed` is set to `boolean`, it acts as a consumer supporting the reversal of types, properties, and other features of type-level programming.
 *
 * When `AsReversed` is set to `true`, it indicates that reversal is enabled. When `AsReversed` is set to `false`, it indicates that reversal is disabled.
 *
 * ## Reversal and inversion
 *
 * Reversal can be thought of as inverting the order or direction of certain aspects of types or properties. For example, reversing a tuple type would result in a tuple with the elements in the opposite order.
 *
 * Inversion typically refers to flipping the logical or structural aspects of types, such as converting a type to its opposite or negating certain conditions.
 *
 * While reversal deals with order, inversion deals with logical or structural negation.
 *
 * @template AsReversed - A boolean indicating whether reversal is enabled.
 */
export type $UseReversed<AsReversed extends boolean = boolean> = {
  /**
   * The capability setting key for the {@linkcode $UseReversed} capability.
   */
  [$UseReversedKeyString]: AsReversed;
};
