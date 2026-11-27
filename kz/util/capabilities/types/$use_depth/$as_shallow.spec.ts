import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsShallow, $UseDepth } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsShallow')
class _ {
  @ShouldBe('the false variant of $UseDepth')
  [TestNames.new](): void {
    assertTypeIs<$AsShallow, $UseDepth<false>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseDepth')
  [TestNames.new](): void {
    assertTypeHas<$AsShallow, $UseDepth>(IS_TRUE);
  }
}
