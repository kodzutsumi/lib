import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseUnsafe,
  $UseUnsafeKey,
  $UseUnsafeKeyString,
} from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseUnsafe')
class _ {
  @ShouldBe('a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseUnsafe<'invalid'>;
  }

  @ShouldBe('keyed by $UseUnsafeKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseUnsafe, $UseUnsafeKey>(IS_TRUE);
  }

  @ShouldBe('a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseUnsafe,
      {
        [$UseUnsafeKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
