import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseFinal,
  $UseFinalKey,
  $UseFinalKeyString,
} from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseFinal')
class _ {
  @ShouldBe('a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseFinal<'invalid'>;
  }

  @ShouldBe('keyed by $UseFinalKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseFinal, $UseFinalKey>(IS_TRUE);
  }

  @ShouldBe('a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseFinal,
      {
        [$UseFinalKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
