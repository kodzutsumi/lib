import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsIncluded, $UseExcluded } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsIncluded')
class _ {
  @ShouldBe('the false variant of $UseExcluded')
  [TestNames.new](): void {
    assertTypeIs<$AsIncluded, $UseExcluded<false>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseExcluded')
  [TestNames.new](): void {
    assertTypeHas<$AsIncluded, $UseExcluded>(IS_TRUE);
  }
}
