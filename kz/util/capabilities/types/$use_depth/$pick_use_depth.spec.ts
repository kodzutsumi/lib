import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsDeep,
  $AsExcluded,
  $AsNullSetting,
  $AsShallow,
  $PickUseDepth,
} from '@kz/utils/capabilities';
import { createGroups } from '@kz/testing/utils';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  excludes: $AsExcluded;
  includes: $AsDeep;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseDepth',
  includes: 'settings include $UseDepth',
});

@TestFixture('$PickUseDepth')
class _ {
  @settings.null
  @ShouldBe('the inferred default setting')
  [TestNames.new](): void {
    type $Settings = Settings['null'];

    assertTypeIs<$PickUseDepth<$Settings>, $AsShallow>(IS_TRUE);
  }

  @settings.null
  @ShouldBe('the provided default setting')
  [TestNames.new](): void {
    type $Settings = Settings['null'];

    assertTypeIs<$PickUseDepth<$Settings, true>, $AsDeep>(IS_TRUE);
  }

  @settings.excludes
  @ShouldBe('the inferred default setting')
  [TestNames.new](): void {
    type $Settings = Settings['excludes'];

    assertTypeIs<$PickUseDepth<$Settings>, $AsShallow>(IS_TRUE);
  }

  @settings.excludes
  @ShouldBe('the provided default setting')
  [TestNames.new](): void {
    type $Settings = Settings['excludes'];

    assertTypeIs<$PickUseDepth<$Settings, true>, $AsDeep>(IS_TRUE);
  }

  @settings.includes
  @ShouldBe('the returned setting')
  [TestNames.new](): void {
    type $Settings = Settings['includes'];

    assertTypeIs<$PickUseDepth<$Settings>, $AsDeep>(IS_TRUE);
  }

  @settings.includes
  @ShouldBe('the returned setting')
  [TestNames.new](): void {
    type $Settings = Settings['includes'];

    assertTypeIs<$PickUseDepth<$Settings, true>, $AsDeep>(IS_TRUE);
  }
}
