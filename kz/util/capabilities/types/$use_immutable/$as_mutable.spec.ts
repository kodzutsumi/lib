import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsMutable, $UseImmutable } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsMutable')
class _ {
  @ShouldBe('the false variant of $UseImmutable')
  [TestNames.new](): void {
    assertTypeIs<$AsMutable, $UseImmutable<false>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseImmutable')
  [TestNames.new](): void {
    assertTypeHas<$AsMutable, $UseImmutable>(IS_TRUE);
  }
}
