import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsUnsafe, $UseUnsafe } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsUnsafe')
class _ {
  @ShouldBe('the true variant of $UseUnsafe')
  [TestNames.new](): void {
    assertTypeIs<$AsUnsafe, $UseUnsafe<true>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseUnsafe')
  [TestNames.new](): void {
    assertTypeHas<$AsUnsafe, $UseUnsafe>(IS_TRUE);
  }
}
