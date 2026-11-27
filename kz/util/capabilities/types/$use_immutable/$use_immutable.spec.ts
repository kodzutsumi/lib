import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseExcluded,
  $UseExcludedKey,
  $UseExcludedKeyString,
} from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseExcluded')
class _ {
  @ShouldBe('a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseExcluded<'invalid'>;
  }

  @ShouldBe('keyed by $UseExcludedKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseExcluded, $UseExcludedKey>(IS_TRUE);
  }

  @ShouldBe('a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseExcluded,
      {
        [$UseExcludedKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
