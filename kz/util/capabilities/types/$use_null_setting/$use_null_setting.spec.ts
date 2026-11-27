import { Should, ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type { $UseNullSetting } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseNullSetting')
class _ {
  @ShouldBe('a null setting')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept no values
    type _ = $UseNullSetting<'invalid'>;
  }

  @Should('have no keys')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseNullSetting, never>(IS_TRUE);
  }

  @ShouldBe('an empty object')
  [TestNames.new](): void {
    assertTypeIs<$UseNullSetting, Record<never, never>>(IS_TRUE);
  }
}
