import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsSetter, $UseSetter } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsSetter')
class _ {
  @ShouldBe('the true variant of $UseSetter')
  [TestNames.new](): void {
    assertTypeIs<$AsSetter, $UseSetter<true>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseSetter')
  [TestNames.new](): void {
    assertTypeHas<$AsSetter, $UseSetter>(IS_TRUE);
  }
}
