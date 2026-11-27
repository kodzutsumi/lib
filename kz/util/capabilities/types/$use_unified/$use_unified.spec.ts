import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseUnified,
  $UseUnifiedKey,
  $UseUnifiedKeyString,
} from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseUnified')
class _ {
  @ShouldBe('a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseUnified<'invalid'>;
  }

  @ShouldBe('keyed by $UseUnifiedKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseUnified, $UseUnifiedKey>(IS_TRUE);
  }

  @ShouldBe('a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseUnified,
      {
        [$UseUnifiedKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
