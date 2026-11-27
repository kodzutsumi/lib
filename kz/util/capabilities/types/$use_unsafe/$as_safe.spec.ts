import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsSafe, $UseUnsafe } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsSafe')
class _ {
  @ShouldBe('the false variant of $UseUnsafe')
  [TestNames.new](): void {
    assertTypeIs<$AsSafe, $UseUnsafe<false>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseUnsafe')
  [TestNames.new](): void {
    assertTypeHas<$AsSafe, $UseUnsafe>(IS_TRUE);
  }
}
