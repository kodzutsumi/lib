import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsExcluded,
  $AsForward,
  $AsNullSetting,
  $AsReversed,
  $PickUseReversed,
} from '@kz/utils/capabilities';
import { createGroups } from '@kz/testing/utils';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  excludes: $AsExcluded;
  includes: $AsReversed;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseReversed',
  includes: 'settings include $UseReversed',
});

@TestFixture('$PickUseReversed')
class _ {
  @settings.null
  @ShouldBe('the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseReversed<Settings['null']>, $AsForward>(IS_TRUE);
  }

  @settings.null
  @ShouldBe('the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseReversed<Settings['null'], true>, $AsReversed>(
      IS_TRUE,
    );
  }

  @settings.excludes
  @ShouldBe('the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseReversed<Settings['excludes']>, $AsForward>(IS_TRUE);
  }

  @settings.excludes
  @ShouldBe('the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseReversed<Settings['excludes'], true>, $AsReversed>(
      IS_TRUE,
    );
  }

  @settings.includes
  @ShouldBe('the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseReversed<Settings['includes']>, $AsReversed>(IS_TRUE);
  }

  @settings.includes
  @ShouldBe('the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseReversed<Settings['includes'], true>, $AsReversed>(
      IS_TRUE,
    );
  }
}
