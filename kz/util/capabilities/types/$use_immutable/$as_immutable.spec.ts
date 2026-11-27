import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsImmutable, $UseImmutable } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsImmutable')
class _ {
  @ShouldBe('the true variant of $UseImmutable')
  [TestNames.new](): void {
    assertTypeIs<$AsImmutable, $UseImmutable<true>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseImmutable')
  [TestNames.new](): void {
    assertTypeHas<$AsImmutable, $UseImmutable>(IS_TRUE);
  }
}
