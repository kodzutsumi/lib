import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseStrict,
  $UseStrictKey,
  $UseStrictKeyString,
} from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseStrict')
class _ {
  @ShouldBe('a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseStrict<'invalid'>;
  }

  @ShouldBe('keyed by $UseStrictKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseStrict, $UseStrictKey>(IS_TRUE);
  }

  @ShouldBe('a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseStrict,
      {
        [$UseStrictKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
