import { TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $Then, $UseThen } from '@kz/utils/capabilities';
import { createGroups, createTakes } from '@kz/testing/utils';

const IS_TRUE = true;
const IS_FALSE = false;

type Inputs = {
  unconstrained: $Then;
  constrained: $Then<string>;
  constrainedUnion: $Then<PropertyKey>;
};

const inputs = createTakes<Inputs>({
  unconstrained: '$Then',
  constrained: '$Then<string>',
  constrainedUnion: '$Then<PropertyKey>',
});

type Settings = {
  unconstrained: $UseThen;
  constrained: $UseThen<string>;
  constrainedUnion: $UseThen<PropertyKey>;
};

const settings = createGroups<Settings>({
  unconstrained: '$UseThen',
  constrained: '$UseThen<string>',
  constrainedUnion: '$UseThen<PropertyKey>',
});

@TestFixture('$Then')
class _ {
  @settings.constrained
  @inputs.unconstrained.ShouldBe('$UseThen')
  [TestNames.new](): void {
    assertTypeIs<Inputs['unconstrained'], Settings['unconstrained']>(IS_TRUE);
  }

  @settings.unconstrained
  @inputs.unconstrained.ShouldBe('assignable to $UseThen')
  [TestNames.new](): void {
    assertTypeHas<Inputs['unconstrained'], Settings['unconstrained']>(IS_TRUE);
  }

  @settings.constrained
  @inputs.constrained.ShouldBe('$UseThen<string>')
  [TestNames.new](): void {
    assertTypeIs<Inputs['constrained'], Settings['constrained']>(IS_TRUE);
  }

  @settings.unconstrained
  @inputs.constrained.ShouldBe('assignable to $UseThen')
  [TestNames.new](): void {
    assertTypeHas<Inputs['constrained'], Settings['unconstrained']>(IS_TRUE);
  }

  @settings.constrainedUnion
  @inputs.constrainedUnion.ShouldBe('$UseThen<PropertyKey>')
  [TestNames.new](): void {
    assertTypeIs<$Then<PropertyKey>, Settings['constrainedUnion']>(IS_TRUE);
  }

  @settings.unconstrained
  @inputs.constrainedUnion.ShouldBe('assignable to $UseThen')
  [TestNames.new](): void {
    assertTypeHas<$Then<PropertyKey>, Settings['unconstrained']>(IS_TRUE);
  }

  @settings.constrained
  @inputs.unconstrained.ShouldBe('unassignable to $UseThen<string>')
  [TestNames.new](): void {
    assertTypeHas<Inputs['unconstrained'], Settings['constrained']>(IS_FALSE);
  }

  @settings.constrained
  @inputs.constrained.ShouldBe('assignable to $UseThen<string>')
  [TestNames.new](): void {
    assertTypeHas<Inputs['constrained'], Settings['constrained']>(IS_TRUE);
  }

  @settings.constrained
  @inputs.constrainedUnion.ShouldBe('unassignable to $UseThen<string>')
  [TestNames.new](): void {
    assertTypeHas<$Then<PropertyKey>, Settings['constrained']>(IS_FALSE);
  }

  @settings.constrainedUnion
  @inputs.unconstrained.ShouldBe('unassignable to $UseThen<PropertyKey>')
  [TestNames.new](): void {
    assertTypeHas<Inputs['unconstrained'], Settings['constrainedUnion']>(
      IS_FALSE,
    );
  }

  @settings.constrainedUnion
  @inputs.constrained.ShouldBe('assignable to $UseThen<PropertyKey>')
  [TestNames.new](): void {
    assertTypeHas<Inputs['constrained'], Settings['constrainedUnion']>(IS_TRUE);
  }

  @settings.constrainedUnion
  @inputs.constrainedUnion.ShouldBe('assignable to $UseThen<PropertyKey>')
  [TestNames.new](): void {
    assertTypeHas<$Then<PropertyKey>, Settings['constrainedUnion']>(IS_TRUE);
  }
}
