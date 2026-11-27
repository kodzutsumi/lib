import { TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsCondition,
  $AsNullSetting,
  $ConditionOf,
  $Else,
  $PickUseCondition,
  $Then,
} from '@kz/utils/capabilities';
import { createGroups, createTakes } from '@kz/testing/utils';

const IS_TRUE = true;

type Inputs = {
  null: null;
  then: $Then<string>;
  else: $Else<number>;
  both: $Then<string> & $Else<number>;
};

const inputs = createTakes<Inputs>({
  null: 'settings are null',
  then: '$Then<string>',
  else: '$Else<number>',
  both: '$Then<string> & $Else<number>',
});

type Settings = {
  defaultInferred: $AsNullSetting;
  then: $Then<string>;
  else: $Else<number>;
  both: $Then<string> & $Else<number>;
};

const settings = createGroups<Settings>({
  defaultInferred: 'settings are empty',
  then: 'settings include $UseThen',
  else: 'settings include $UseElse',
  both: 'settings include both $UseThen and $UseElse',
});

@TestFixture('$PickUseCondition')
class _ {
  @settings.defaultInferred
  @inputs.null.ShouldBe('$AsCondition')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['null'], Settings['defaultInferred']>,
      $AsCondition
    >(IS_TRUE);
  }

  @settings.defaultInferred
  @inputs.then.ShouldBe('$ConditionOf<string, false>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['then']>,
      $ConditionOf<string, false>
    >(IS_TRUE);
  }

  @settings.defaultInferred
  @inputs.else.ShouldBe('$ConditionOf<true, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['else'], Settings['defaultInferred']>,
      $ConditionOf<true, number>
    >(
      IS_TRUE,
    );
  }

  @settings.defaultInferred
  @inputs.both.ShouldBe('$ConditionOf<string, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['both'], Settings['defaultInferred']>,
      $ConditionOf<string, number>
    >(IS_TRUE);
  }

  @settings.then
  @inputs.null.ShouldBe('$ConditionOf<string, false>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['null'], Settings['then']>,
      $ConditionOf<string, false>
    >(IS_TRUE);
  }

  @settings.then
  @inputs.then.ShouldBe('$ConditionOf<string, false>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['then'], Settings['then']>,
      $ConditionOf<string, false>
    >(IS_TRUE);
  }

  @settings.then
  @inputs.else.ShouldBe('$ConditionOf<string, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['else'], Settings['then']>,
      $ConditionOf<string, number>
    >(IS_TRUE);
  }

  @settings.then
  @inputs.both.ShouldBe('$ConditionOf<string, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['both'], Settings['then']>,
      $ConditionOf<string, number>
    >(IS_TRUE);
  }

  @settings.else
  @inputs.null.ShouldBe('$ConditionOf<true, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['null'], Settings['else']>,
      $ConditionOf<true, number>
    >(IS_TRUE);
  }

  @settings.else
  @inputs.then.ShouldBe('$ConditionOf<string, false>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['then'], Settings['else']>,
      $ConditionOf<string, number>
    >(IS_TRUE);
  }

  @settings.else
  @inputs.else.ShouldBe('$ConditionOf<true, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['else'], Settings['else']>,
      $ConditionOf<true, number>
    >(IS_TRUE);
  }

  @settings.else
  @inputs.both.ShouldBe('$ConditionOf<string, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['both'], Settings['else']>,
      $ConditionOf<string, number>
    >(IS_TRUE);
  }

  @settings.both
  @inputs.null.ShouldBe('$ConditionOf<string, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['null'], Settings['both']>,
      $ConditionOf<string, number>
    >(IS_TRUE);
  }

  @settings.both
  @inputs.then.ShouldBe('$ConditionOf<string, false>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['then'], Settings['both']>,
      $ConditionOf<string, number>
    >(IS_TRUE);
  }

  @settings.both
  @inputs.else.ShouldBe('$ConditionOf<string, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['else'], Settings['both']>,
      $ConditionOf<string, number>
    >(IS_TRUE);
  }

  @settings.both
  @inputs.both.ShouldBe('$ConditionOf<string, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['both'], Settings['both']>,
      $ConditionOf<string, number>
    >(IS_TRUE);
  }
}
