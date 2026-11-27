import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseElse,
  $UseElseKey,
  $UseElseKeyString,
} from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseElse')
class _ {
  @ShouldBe('keyed by $UseElseKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseElse, $UseElseKey>(IS_TRUE);
  }

  @ShouldBe('a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseElse,
      {
        [$UseElseKeyString]: unknown;
      }
    >(IS_TRUE);
  }
}
