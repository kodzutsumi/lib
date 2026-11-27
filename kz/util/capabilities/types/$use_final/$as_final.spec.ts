import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsFinal, $UseFinal } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsFinal')
class _ {
  @ShouldBe('the true variant of $UseFinal')
  [TestNames.new](): void {
    assertTypeIs<$AsFinal, $UseFinal<true>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseFinal')
  [TestNames.new](): void {
    assertTypeHas<$AsFinal, $UseFinal>(IS_TRUE);
  }
}
