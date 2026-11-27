import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsDeep, $UseDepth } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsDeep')
class _ {
  @ShouldBe('the true variant of $UseDepth')
  [TestNames.new](): void {
    assertTypeIs<$AsDeep, $UseDepth<true>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseDepth')
  [TestNames.new](): void {
    assertTypeHas<$AsDeep, $UseDepth>(IS_TRUE);
  }
}
