import { TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $Else, $UseElse } from '@kz/utils/capabilities';
import { createGroups, createTakes } from '@kz/testing/utils';

const IS_TRUE = true;
const IS_FALSE = false;

type Inputs = {
  unconstrained: $Else;
  constrained: $Else<number>;
  constrainedUnion: $Else<PropertyKey>;
};

const inputs = createTakes<Inputs>({
  unconstrained: '$Else',
  constrained: '$Else<number>',
  constrainedUnion: '$Else<PropertyKey>',
});

type Settings = {
  unconstrained: $UseElse;
  constrained: $UseElse<number>;
  constrainedUnion: $UseElse<PropertyKey>;
};

const settings = createGroups<Settings>({
  unconstrained: '$UseElse',
  constrained: '$UseElse<number>',
  constrainedUnion: '$UseElse<PropertyKey>',
});

@TestFixture('$Else')
class _ {
  @settings.constrained
  @inputs.unconstrained.ShouldBe('$UseElse')
  [TestNames.new](): void {
    assertTypeIs<Inputs['unconstrained'], Settings['unconstrained']>(IS_TRUE);
  }

  @settings.unconstrained
  @inputs.unconstrained.ShouldBe('assignable to $UseElse')
  [TestNames.new](): void {
    assertTypeHas<Inputs['unconstrained'], Settings['unconstrained']>(IS_TRUE);
  }

  @settings.constrained
  @inputs.constrained.ShouldBe('$UseElse<number>')
  [TestNames.new](): void {
    assertTypeIs<Inputs['constrained'], Settings['constrained']>(IS_TRUE);
  }

  @settings.unconstrained
  @inputs.constrained.ShouldBe('assignable to $UseElse')
  [TestNames.new](): void {
    assertTypeHas<Inputs['constrained'], Settings['unconstrained']>(IS_TRUE);
  }

  @settings.constrainedUnion
  @inputs.constrainedUnion.ShouldBe('$UseElse<PropertyKey>')
  [TestNames.new](): void {
    assertTypeIs<$Else<PropertyKey>, Settings['constrainedUnion']>(IS_TRUE);
  }

  @settings.unconstrained
  @inputs.constrainedUnion.ShouldBe('assignable to $UseElse')
  [TestNames.new](): void {
    assertTypeHas<$Else<PropertyKey>, Settings['unconstrained']>(IS_TRUE);
  }

  @settings.constrained
  @inputs.unconstrained.ShouldBe('unassignable to $UseElse<number>')
  [TestNames.new](): void {
    assertTypeHas<Inputs['unconstrained'], Settings['constrained']>(IS_FALSE);
  }

  @settings.constrained
  @inputs.constrained.ShouldBe('assignable to $UseElse<number>')
  [TestNames.new](): void {
    assertTypeHas<Inputs['constrained'], Settings['constrained']>(IS_TRUE);
  }

  @settings.constrained
  @inputs.constrainedUnion.ShouldBe('unassignable to $UseElse<number>')
  [TestNames.new](): void {
    assertTypeHas<$Else<PropertyKey>, Settings['constrained']>(IS_FALSE);
  }

  @settings.constrainedUnion
  @inputs.unconstrained.ShouldBe('unassignable to $UseElse<PropertyKey>')
  [TestNames.new](): void {
    assertTypeHas<Inputs['unconstrained'], Settings['constrainedUnion']>(
      IS_FALSE,
    );
  }

  @settings.constrainedUnion
  @inputs.constrained.ShouldBe('assignable to $UseElse<PropertyKey>')
  [TestNames.new](): void {
    assertTypeHas<Inputs['constrained'], Settings['constrainedUnion']>(IS_TRUE);
  }

  @settings.constrainedUnion
  @inputs.constrainedUnion.ShouldBe('assignable to $UseElse<PropertyKey>')
  [TestNames.new](): void {
    assertTypeHas<$Else<PropertyKey>, Settings['constrainedUnion']>(IS_TRUE);
  }
}
