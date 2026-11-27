import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsStrict, $UseStrict } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsStrict')
class _ {
  @ShouldBe('the true variant of $UseStrict')
  [TestNames.new](): void {
    assertTypeIs<$AsStrict, $UseStrict<true>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseStrict')
  [TestNames.new](): void {
    assertTypeHas<$AsStrict, $UseStrict>(IS_TRUE);
  }
}
