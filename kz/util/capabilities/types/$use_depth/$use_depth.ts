import type { $DepthValue } from './$depth_value.ts';
import type { $UseDepthKeyString } from './$constants.ts';

/**
 * A capability consumer/provider supporting navigation depth.
 *
 * When `Depth` is `false`, depth navigation is disabled. When `Depth` is `true`, maximum (`10`) depth navigation is enabled.
 * When `Depth` is a numeric value, it specifies the maximum navigation depth.
 *
 * @example Deeply converting property types
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 * import type {
 *   $AsDeep,
 *   $AsShallow,
 *   $ConditionOf,
 *   $DecrementDepth,
 *   $IsDeep,
 *   $LevelOf,
 *   $UseDepth,
 * } from '@kz/utils/capabilities';
 *
 * const IS_TRUE = true;
 *
 * type UserData = {
 *   id: number;          // Level 0 (root properties)
 *   profile: {
 *     active: boolean;   // Level 1
 *     dates: {
 *       created: Date;   // Level 2
 *       birthday: {
 *         month: number; // Level 3
 *         day: number;   // Level 3
 *       };
 *     };
 *   };
 * };
 *
 * type PropsToString<
 *   T extends Record<PropertyKey, unknown>,
 *   $Depth extends $UseDepth = $AsShallow,
 * > = {
 *   [K in keyof T]: T[K] extends string ? T[K]
 *     : T[K] extends Record<PropertyKey, unknown> ? $IsDeep<
 *         $Depth,
 *         $ConditionOf<PropsToString<T[K], $DecrementDepth<$Depth>>, T[K]>
 *       >
 *     : T[K] extends Array<infer EType>
 *       ? EType extends Record<PropertyKey, unknown> ? $IsDeep<
 *           $Depth,
 *           $ConditionOf<PropsToString<EType, $DecrementDepth<$Depth>>, EType>
 *         >[]
 *       : EType[]
 *     : string;
 * };
 *
 * type Shallow = PropsToString<UserData, $AsShallow>;
 * type Level2 = PropsToString<UserData, $LevelOf<2>>;
 * type Deep = PropsToString<UserData, $AsDeep>;
 *
 * assertTypeIs<Shallow, {
 *   id: string;
 *   profile: {
 *     active: boolean;
 *     dates: {
 *       created: Date;
 *       birthday: {
 *         month: number;
 *         day: number;
 *       };
 *     };
 *   };
 * }>(IS_TRUE);
 *
 * assertTypeIs<Level2, {
 *   id: string;
 *   profile: {
 *     active: string;
 *     dates: {
 *       created: string;
 *       birthday: {
 *         month: number;
 *         day: number;
 *       };
 *     };
 *   };
 * }>(IS_TRUE);
 *
 * assertTypeIs<Deep, {
 *   id: string;
 *   profile: {
 *     active: string;
 *     dates: {
 *       created: string;
 *       birthday: {
 *         month: string;
 *         day: string;
 *       };
 *     };
 *   };
 * }>(IS_TRUE);
 * ```
 *
 * @template Depth - The type representing the depth of navigation.
 */
export type $UseDepth<Depth extends $DepthValue = $DepthValue> = {
  /**
   * The capability setting key for the {@linkcode $UseDepth} capability.
   */
  [$UseDepthKeyString]: Depth;
};
