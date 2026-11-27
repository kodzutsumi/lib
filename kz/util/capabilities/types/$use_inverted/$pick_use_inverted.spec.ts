import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsExcluded,
  $AsInitial,
  $AsInverted,
  $AsNullSetting,
  $PickUseInverted,
} from '@kz/utils/capabilities';
import { createGroups } from '@kz/testing/utils';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  excludes: $AsExcluded;
  includes: $AsInverted;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseInverted',
  includes: 'settings include $UseInverted',
});

@TestFixture('$PickUseInverted')
class _ {
  @settings.null
  @ShouldBe('the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseInverted<Settings['null']>, $AsInitial>(IS_TRUE);
  }

  @settings.null
  @ShouldBe('the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseInverted<Settings['null'], true>, $AsInverted>(
      IS_TRUE,
    );
  }

  @settings.excludes
  @ShouldBe('the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseInverted<Settings['excludes']>, $AsInitial>(IS_TRUE);
  }

  @settings.excludes
  @ShouldBe('the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseInverted<Settings['excludes'], true>, $AsInverted>(
      IS_TRUE,
    );
  }

  @settings.includes
  @ShouldBe('the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseInverted<Settings['includes']>, $AsInverted>(IS_TRUE);
  }

  @settings.includes
  @ShouldBe('the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseInverted<Settings['includes'], true>, $AsInverted>(
      IS_TRUE,
    );
  }
}
