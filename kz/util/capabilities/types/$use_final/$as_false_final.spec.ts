import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsFalseFinal, $UseFinal } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsFalseFinal')
class _ {
  @ShouldBe('the false variant of $UseFinal')
  [TestNames.new](): void {
    assertTypeIs<$AsFalseFinal, $UseFinal<false>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseFinal')
  [TestNames.new](): void {
    assertTypeHas<$AsFalseFinal, $UseFinal>(IS_TRUE);
  }
}
