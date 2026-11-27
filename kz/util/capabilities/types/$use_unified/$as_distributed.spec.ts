import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsDistributed, $UseUnified } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsDistributed')
class _ {
  @ShouldBe('the false variant of $UseUnified')
  [TestNames.new](): void {
    assertTypeIs<$AsDistributed, $UseUnified<false>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseUnified')
  [TestNames.new](): void {
    assertTypeHas<$AsDistributed, $UseUnified>(IS_TRUE);
  }
}
