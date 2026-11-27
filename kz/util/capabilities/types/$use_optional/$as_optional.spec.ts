import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsOptional, $UseOptional } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsOptional')
class _ {
  @ShouldBe('the true variant of $UseOptional')
  [TestNames.new](): void {
    assertTypeIs<$AsOptional, $UseOptional<true>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseOptional')
  [TestNames.new](): void {
    assertTypeHas<$AsOptional, $UseOptional>(IS_TRUE);
  }
}
