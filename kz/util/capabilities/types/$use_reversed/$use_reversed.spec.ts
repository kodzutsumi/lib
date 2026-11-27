import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseReversed,
  $UseReversedKey,
  $UseReversedKeyString,
} from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseReversed')
class _ {
  @ShouldBe('a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseReversed<'invalid'>;
  }

  @ShouldBe('keyed by $UseReversedKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseReversed, $UseReversedKey>(IS_TRUE);
  }

  @ShouldBe('a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseReversed,
      {
        [$UseReversedKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
