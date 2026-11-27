import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsTrueFinal, $UseFinal } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsTrueFinal')
class _ {
  @ShouldBe('the true variant of $UseFinal')
  [TestNames.new](): void {
    assertTypeIs<$AsTrueFinal, $UseFinal<true>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseFinal')
  [TestNames.new](): void {
    assertTypeHas<$AsTrueFinal, $UseFinal>(IS_TRUE);
  }
}
