import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsGetter, $UseSetter } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsGetter')
class _ {
  @ShouldBe('the false variant of $UseSetter')
  [TestNames.new](): void {
    assertTypeIs<$AsGetter, $UseSetter<false>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseSetter')
  [TestNames.new](): void {
    assertTypeHas<$AsGetter, $UseSetter>(IS_TRUE);
  }
}
