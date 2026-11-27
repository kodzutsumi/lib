import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseOptional,
  $UseOptionalKey,
  $UseOptionalKeyString,
} from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseOptional')
class _ {
  @ShouldBe('a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseOptional<'invalid'>;
  }

  @ShouldBe('keyed by $UseOptionalKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseOptional, $UseOptionalKey>(IS_TRUE);
  }

  @ShouldBe('a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseOptional,
      {
        [$UseOptionalKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
