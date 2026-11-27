import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsExcluded,
  $AsFinal,
  $AsNullSetting,
  $AsRunoff,
  $PickUseFinal,
} from '@kz/utils/capabilities';
import { createGroups } from '@kz/testing/utils';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  excludes: $AsExcluded;
  includes: $AsFinal;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseFinal',
  includes: 'settings include $UseFinal',
});

@TestFixture('$PickUseFinal')
class _ {
  @settings.null
  @ShouldBe('the inferred default setting')
  [TestNames.new](): void {
    type $Settings = Settings['null'];

    assertTypeIs<$PickUseFinal<$Settings>, $AsRunoff>(IS_TRUE);
  }

  @settings.null
  @ShouldBe('the provided default setting')
  [TestNames.new](): void {
    type $Settings = Settings['null'];

    assertTypeIs<$PickUseFinal<$Settings, true>, $AsFinal>(IS_TRUE);
  }

  @settings.excludes
  @ShouldBe('the inferred default setting')
  [TestNames.new](): void {
    type $Settings = Settings['excludes'];

    assertTypeIs<$PickUseFinal<$Settings>, $AsRunoff>(IS_TRUE);
  }

  @settings.excludes
  @ShouldBe('the provided default setting')
  [TestNames.new](): void {
    type $Settings = Settings['excludes'];

    assertTypeIs<$PickUseFinal<$Settings, true>, $AsFinal>(IS_TRUE);
  }

  @settings.includes
  @ShouldBe('the returned setting')
  [TestNames.new](): void {
    type $Settings = Settings['includes'];

    assertTypeIs<$PickUseFinal<$Settings>, $AsFinal>(IS_TRUE);
  }

  @settings.includes
  @ShouldBe('the returned setting')
  [TestNames.new](): void {
    type $Settings = Settings['includes'];

    assertTypeIs<$PickUseFinal<$Settings, true>, $AsFinal>(IS_TRUE);
  }
}
