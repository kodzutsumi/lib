import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsUnified, $UseUnified } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsUnified')
class _ {
  @ShouldBe('the true variant of $UseUnified')
  [TestNames.new](): void {
    assertTypeIs<$AsUnified, $UseUnified<true>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseUnified')
  [TestNames.new](): void {
    assertTypeHas<$AsUnified, $UseUnified>(IS_TRUE);
  }
}
