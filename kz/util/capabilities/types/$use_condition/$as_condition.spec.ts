import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type {
  $AsCondition,
  $Else,
  $Then,
  $UseCondition,
} from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsCondition')
class _ {
  @ShouldBe('$Then<true> & $Else<false>')
  [TestNames.new](): void {
    assertTypeIs<$AsCondition, $Then<true> & $Else<false>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseCondition')
  [TestNames.new](): void {
    assertTypeHas<$AsCondition, $UseCondition>(IS_TRUE);
  }
}
