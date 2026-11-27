import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseThen,
  $UseThenKey,
  $UseThenKeyString,
} from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseThen')
class _ {
  @ShouldBe('keyed by $UseThenKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseThen, $UseThenKey>(IS_TRUE);
  }

  @ShouldBe('a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseThen,
      {
        [$UseThenKeyString]: unknown;
      }
    >(IS_TRUE);
  }
}
