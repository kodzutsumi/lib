import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseSetter,
  $UseSetterKey,
  $UseSetterKeyString,
} from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseSetter')
class _ {
  @ShouldBe('a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseSetter<'invalid'>;
  }

  @ShouldBe('keyed by $UseSetterKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseSetter, $UseSetterKey>(IS_TRUE);
  }

  @ShouldBe('a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseSetter,
      {
        [$UseSetterKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
