import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsRunoff, $UseFinal } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsRunoff')
class _ {
  @ShouldBe('the false variant of $UseFinal')
  [TestNames.new](): void {
    assertTypeIs<$AsRunoff, $UseFinal<false>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseFinal')
  [TestNames.new](): void {
    assertTypeHas<$AsRunoff, $UseFinal>(IS_TRUE);
  }
}
