import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsExcluded,
  $AsGetter,
  $AsNullSetting,
  $AsSetter,
  $PickUseSetter,
} from '@kz/utils/capabilities';
import { createGroups } from '@kz/testing/utils';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  excludes: $AsExcluded;
  includes: $AsSetter;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseSetter',
  includes: 'settings include $UseSetter',
});

@TestFixture('$PickUseSetter')
class _ {
  @settings.null
  @ShouldBe('the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseSetter<Settings['null']>, $AsGetter>(IS_TRUE);
  }

  @settings.null
  @ShouldBe('the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseSetter<Settings['null'], true>, $AsSetter>(IS_TRUE);
  }

  @settings.excludes
  @ShouldBe('the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseSetter<Settings['excludes']>, $AsGetter>(IS_TRUE);
  }

  @settings.excludes
  @ShouldBe('the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseSetter<Settings['excludes'], true>, $AsSetter>(
      IS_TRUE,
    );
  }

  @settings.includes
  @ShouldBe('the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseSetter<Settings['includes']>, $AsSetter>(IS_TRUE);
  }

  @settings.includes
  @ShouldBe('the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseSetter<Settings['includes'], true>, $AsSetter>(
      IS_TRUE,
    );
  }
}
