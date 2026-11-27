import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsRequired, $UseOptional } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsRequired')
class _ {
  @ShouldBe('the false variant of $UseOptional')
  [TestNames.new](): void {
    assertTypeIs<$AsRequired, $UseOptional<false>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseOptional')
  [TestNames.new](): void {
    assertTypeHas<$AsRequired, $UseOptional>(IS_TRUE);
  }
}
