import { Should, ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsNullSetting,
  $AsStrict,
  $ConditionOf,
  $Else,
  $Then,
  $UseCondition,
  $UseElse,
  $UseThen,
} from '@kz/utils/capabilities';
import { createGroups } from '@kz/testing/utils';

const IS_TRUE = true;

type Settings = {
  default: null;
  inferred: $AsNullSetting;
  constrainedThen: $UseThen<string>;
  constrainedElse: $UseElse<number>;
  constrainedCondition: $UseThen<string> & $UseElse<number>;
  requiredCondition: $UseThen & $UseElse & $AsStrict;
  requiredConstrainedThen: $UseThen<string> & $AsStrict;
  requiredConstrainedElse: $UseElse<number> & $AsStrict;
  requiredConstrainedCondition: $UseThen<string> & $UseElse<number> & $AsStrict;
};

const settings = createGroups<Settings>({
  default: 'No settings',
  inferred: '$AsNullSetting',
  constrainedThen: '$UseThen<string>',
  constrainedElse: '$UseElse<number>',
  constrainedCondition: '$UseThen<string> | $UseElse<number>',
  requiredCondition: '$UseThen & $UseElse',
  requiredConstrainedThen: '$UseThen<string>',
  requiredConstrainedElse: '$UseElse<number>',
  requiredConstrainedCondition: '$UseThen<string> & $UseElse<number>',
});

@TestFixture('$UseCondition')
class _ {
  @settings.default
  @ShouldBe('a union of $UseThen<unknown> and $UseElse<unknown>')
  [TestNames.new](): void {
    assertTypeIs<$UseThen<unknown> | $UseElse<unknown>, $UseCondition>(IS_TRUE);
  }

  @settings.inferred
  @ShouldBe('$UseCondition')
  [TestNames.new](): void {
    assertTypeIs<$UseCondition, $UseCondition<Settings['inferred']>>(IS_TRUE);
  }

  @settings.constrainedThen
  @ShouldBe('a union of $UseThen<ThenType> and $UseElse<unknown>')
  [TestNames.new](): void {
    assertTypeIs<
      $UseThen<string> | $UseElse<unknown>,
      $UseCondition<$Then<string>>
    >(IS_TRUE);
  }

  @settings.constrainedThen
  @Should('limit what can be assigned to $UseCondition')
  [TestNames.new](): void {
    type Test<T extends $UseCondition<Settings['constrainedThen']>> = T;

    // @ts-expect-error - $Then<number> does not extend $UseCondition<$Then<string>>
    type _ = Test<$Then<number>>;
  }

  @settings.constrainedElse
  @Should('limit what can be assigned to $UseCondition')
  [TestNames.new](): void {
    type Test<T extends $UseCondition<Settings['constrainedElse']>> = T;

    // @ts-expect-error - $Else<string> does not extend $UseCondition<$Else<number>>
    type _ = Test<$Else<string>>;
  }

  @settings.constrainedCondition
  @Should('limit what can be assigned to $UseCondition')
  [TestNames.new](): void {
    type Test<T extends $UseCondition<Settings['constrainedCondition']>> = T;

    // @ts-expect-error - $Then<number> & $Else<string> does not extend $UseCondition<$Then<string> & $Else<number> & $AsStrict>
    type _ = Test<$ConditionOf<number, string>>;
  }

  @settings.requiredCondition
  @Should('require both the "then" and "else" types')
  [TestNames.new](): void {
    type Test<T extends $UseCondition<Settings['requiredCondition']>> = T;

    // @ts-expect-error - $Then is missing
    type _ = Test<$Else<string>>;
  }

  @settings.requiredConstrainedThen
  @Should(
    'require the "then" type constrained to `ThenType` and the unconstrained "else" type',
  )
  [TestNames.new](): void {
    type Test<T extends $UseCondition<Settings['requiredConstrainedThen']>> = T;

    // @ts-expect-error - $Then is missing
    type _ = Test<$Else<string>>;

    // @ts-expect-error - $Then<number> does not extend $Then<string>
    type __ = Test<$ConditionOf<number, unknown>>;
  }

  @settings.requiredConstrainedElse
  @Should(
    'require the "else" type constrained to `ElseType` and the unconstrained "then" type',
  )
  [TestNames.new](): void {
    type Test<T extends $UseCondition<Settings['requiredConstrainedElse']>> = T;

    // @ts-expect-error - $Then is missing
    type _ = Test<$Else<string>>;

    // @ts-expect-error - $Else<string> does not extend $Else<number>
    type _ = Test<$ConditionOf<number, string>>;
  }

  @settings.requiredConstrainedCondition
  @Should(
    'require the "then" and "else" types constrained to `ThenType` and `ElseType` respectively',
  )
  [TestNames.new](): void {
    type Test<
      T extends $UseCondition<Settings['requiredConstrainedCondition']>,
    > = T;

    // @ts-expect-error - $Then is missing
    type _ = Test<$Else<string>>;

    // @ts-expect-error - $Then<number> does not extend $Then<string>
    type _ = Test<$ConditionOf<number, number>>;

    // @ts-expect-error - $Else<string> does not extend $Else<number>
    type _ = Test<$ConditionOf<string, string>>;
  }
}
