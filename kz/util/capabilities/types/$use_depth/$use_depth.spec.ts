import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $DepthValue,
  $UseDepth,
  $UseDepthKey,
  $UseDepthKeyString,
} from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseDepth')
class _ {
  @ShouldBe('a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean or numeric values
    type _ = $UseDepth<'invalid'>;
  }

  @ShouldBe('keyed by $UseDepthKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseDepth, $UseDepthKey>(IS_TRUE);
  }

  @ShouldBe('a $DepthValue setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseDepth,
      {
        [$UseDepthKeyString]: $DepthValue;
      }
    >(IS_TRUE);
  }
}
