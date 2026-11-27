import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseInverted,
  $UseInvertedKey,
  $UseInvertedKeyString,
} from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseInverted')
class _ {
  @ShouldBe('a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseInverted<'invalid'>;
  }

  @ShouldBe('keyed by $UseInvertedKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseInverted, $UseInvertedKey>(IS_TRUE);
  }

  @ShouldBe('a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseInverted,
      {
        [$UseInvertedKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
