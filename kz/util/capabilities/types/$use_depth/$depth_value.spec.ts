import { Should, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas } from '@kz/testing/types';

import type { $DepthLevel, $DepthValue } from '@kz/utils/capabilities';

const IS_TRUE = true;

@TestFixture('$DepthValue')
class _ {
  @Should('contain boolean')
  [TestNames.new](): void {
    assertTypeHas<$DepthValue, boolean>(IS_TRUE);
  }

  @Should('contain $DepthLevel')
  [TestNames.new](): void {
    assertTypeHas<$DepthValue, $DepthLevel>(IS_TRUE);
  }
}
