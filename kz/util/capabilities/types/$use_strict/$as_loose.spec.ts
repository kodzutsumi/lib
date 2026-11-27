import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsLoose, $UseStrict } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsLoose')
class _ {
  @ShouldBe('the false variant of $UseStrict')
  [TestNames.new](): void {
    assertTypeIs<$AsLoose, $UseStrict<false>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseStrict')
  [TestNames.new](): void {
    assertTypeHas<$AsLoose, $UseStrict>(IS_TRUE);
  }
}
