import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsInverted, $UseInverted } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsInverted')
class _ {
  @ShouldBe('the true variant of $UseInverted')
  [TestNames.new](): void {
    assertTypeIs<$AsInverted, $UseInverted<true>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseInverted')
  [TestNames.new](): void {
    assertTypeHas<$AsInverted, $UseInverted>(IS_TRUE);
  }
}
