import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsExcluded, $UseExcluded } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsExcluded')
class _ {
  @ShouldBe('the true variant of $UseExcluded')
  [TestNames.new](): void {
    assertTypeIs<$AsExcluded, $UseExcluded<true>>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseExcluded')
  [TestNames.new](): void {
    assertTypeHas<$AsExcluded, $UseExcluded>(IS_TRUE);
  }
}
