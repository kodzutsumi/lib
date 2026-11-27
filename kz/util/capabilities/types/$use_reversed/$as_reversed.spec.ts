import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsReversed, $UseReversed } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsReversed')
class _ {
  @ShouldBe('the true variant of $UseReversed')
  [TestNames.new](): void {
    assertTypeIs<$AsReversed, $UseReversed<true>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseReversed')
  [TestNames.new](): void {
    assertTypeHas<$AsReversed, $UseReversed>(IS_TRUE);
  }
}
