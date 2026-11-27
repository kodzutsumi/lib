import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsForward, $UseReversed } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsForward')
class _ {
  @ShouldBe('the false variant of $UseReversed')
  [TestNames.new](): void {
    assertTypeIs<$AsForward, $UseReversed<false>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseReversed')
  [TestNames.new](): void {
    assertTypeHas<$AsForward, $UseReversed>(IS_TRUE);
  }
}
