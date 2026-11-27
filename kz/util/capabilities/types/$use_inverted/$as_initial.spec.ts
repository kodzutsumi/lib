import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsInitial, $UseInverted } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsInitial')
class _ {
  @ShouldBe('the false variant of $UseInverted')
  [TestNames.new](): void {
    assertTypeIs<$AsInitial, $UseInverted<false>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseInverted')
  [TestNames.new](): void {
    assertTypeHas<$AsInitial, $UseInverted>(IS_TRUE);
  }
}
