import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $LevelOf, $UseDepth } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$LevelOf')
class _ {
  @ShouldBe('the specific depth variant of $UseDepth')
  [TestNames.new](): void {
    assertTypeIs<$LevelOf<1>, $UseDepth<1>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseDepth')
  [TestNames.new](): void {
    assertTypeHas<$LevelOf<1>, $UseDepth>(IS_TRUE);
  }

  @ShouldBe('limited to values 1-10')
  [TestNames.new](): void {
    // @ts-expect-error - Should not be less than 1
    type _ = $UseDepth<0>;

    // @ts-expect-error - Should not be greater than 10
    type _ = $UseDepth<11>;
  }
}
