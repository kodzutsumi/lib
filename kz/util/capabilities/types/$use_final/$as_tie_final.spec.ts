import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsTieFinal, $UseFinal } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsTieFinal')
class _ {
  @ShouldBe('the boolean variant of $UseFinal')
  [TestNames.new](): void {
    assertTypeIs<$AsTieFinal, $UseFinal<boolean>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseFinal')
  [TestNames.new](): void {
    assertTypeHas<$AsTieFinal, $UseFinal>(IS_TRUE);
  }
}
