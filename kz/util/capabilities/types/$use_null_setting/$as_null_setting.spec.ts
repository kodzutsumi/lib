import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsNullSetting, $UseNullSetting } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsNullSetting')
class _ {
  @ShouldBe('the null variant of $UseNullSetting')
  [TestNames.new](): void {
    assertTypeIs<$AsNullSetting, $UseNullSetting>(IS_TRUE);
  }

  @ShouldBe('assignable to $UseNullSetting')
  [TestNames.new](): void {
    assertTypeHas<$AsNullSetting, $UseNullSetting>(IS_TRUE);
  }
}
