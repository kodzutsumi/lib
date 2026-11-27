import { Should, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas } from '@kz/testing/types';

import type { $DepthLevel } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$DepthLevel')
class _ {
  @Should('contain 1')
  [TestNames.new](): void {
    assertTypeHas<$DepthLevel, 1>(IS_TRUE);
  }

  @Should('contain 2')
  [TestNames.new](): void {
    assertTypeHas<$DepthLevel, 2>(IS_TRUE);
  }

  @Should('contain 3')
  [TestNames.new](): void {
    assertTypeHas<$DepthLevel, 3>(IS_TRUE);
  }

  @Should('contain 4')
  [TestNames.new](): void {
    assertTypeHas<$DepthLevel, 4>(IS_TRUE);
  }

  @Should('contain 5')
  [TestNames.new](): void {
    assertTypeHas<$DepthLevel, 5>(IS_TRUE);
  }

  @Should('contain 6')
  [TestNames.new](): void {
    assertTypeHas<$DepthLevel, 6>(IS_TRUE);
  }

  @Should('contain 7')
  [TestNames.new](): void {
    assertTypeHas<$DepthLevel, 7>(IS_TRUE);
  }

  @Should('contain 8')
  [TestNames.new](): void {
    assertTypeHas<$DepthLevel, 8>(IS_TRUE);
  }

  @Should('contain 9')
  [TestNames.new](): void {
    assertTypeHas<$DepthLevel, 9>(IS_TRUE);
  }

  @Should('contain 10')
  [TestNames.new](): void {
    assertTypeHas<$DepthLevel, 10>(IS_TRUE);
  }
}
