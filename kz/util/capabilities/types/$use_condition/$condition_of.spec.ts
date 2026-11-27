import { TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type {
  $ConditionOf,
  $Else,
  $Then,
  $UseCondition,
} from '@kz/utils/capabilities';
import { createTakes } from '@kz/testing/utils';

const IS_TRUE = true;

type Results = {
  default: $ConditionOf;
  then: $ConditionOf<string>;
  thenElse: $ConditionOf<string, number>;
};

const results = createTakes<Results>({
  default: [],
  then: ['ThenType'],
  thenElse: ['ThenType', 'ElseType'],
});

@TestFixture('$ConditionOf')
class _ {
  @results.default.ShouldBe('$Then & $Else')
  [TestNames.new](): void {
    assertTypeIs<Results['default'], $Then & $Else>(IS_TRUE);
  }

  @results.default.ShouldBe('assignable to $UseCondition')
  [TestNames.new](): void {
    assertTypeHas<Results['default'], $UseCondition>(IS_TRUE);
  }

  @results.then.ShouldBe('$Then<string> & $Else')
  [TestNames.new](): void {
    assertTypeIs<Results['then'], $Then<string> & $Else>(IS_TRUE);
  }

  @results.then.ShouldBe('assignable to $UseCondition')
  [TestNames.new](): void {
    assertTypeHas<Results['then'], $UseCondition>(IS_TRUE);
  }

  @results.thenElse.ShouldBe('$Then<string> & $Else<number>')
  [TestNames.new](): void {
    assertTypeIs<Results['thenElse'], $Then<string> & $Else<number>>(
      IS_TRUE,
    );
  }

  @results.thenElse.ShouldBe('assignable to $UseCondition')
  [TestNames.new](): void {
    assertTypeHas<Results['thenElse'], $UseCondition>(IS_TRUE);
  }
}
