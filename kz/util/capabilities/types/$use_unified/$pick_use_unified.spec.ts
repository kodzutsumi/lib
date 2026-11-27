import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsDistributed,
  $AsExcluded,
  $AsNullSetting,
  $AsUnified,
  $PickUseUnified,
} from '@kz/utils/capabilities';
import { createGroups } from '@kz/testing/utils';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  excludes: $AsExcluded;
  includes: $AsUnified;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseUnified',
  includes: 'settings include $UseUnified',
});

@TestFixture('$PickUseUnified')
class _ {
  @settings.null
  @ShouldBe('the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseUnified<Settings['null']>, $AsDistributed>(IS_TRUE);
  }

  @settings.null
  @ShouldBe('the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseUnified<Settings['null'], true>, $AsUnified>(IS_TRUE);
  }

  @settings.excludes
  @ShouldBe('the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseUnified<Settings['excludes']>, $AsDistributed>(
      IS_TRUE,
    );
  }

  @settings.excludes
  @ShouldBe('the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseUnified<Settings['excludes'], true>, $AsUnified>(
      IS_TRUE,
    );
  }

  @settings.includes
  @ShouldBe('the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseUnified<Settings['includes']>, $AsUnified>(IS_TRUE);
  }

  @settings.includes
  @ShouldBe('the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseUnified<Settings['includes'], true>, $AsUnified>(
      IS_TRUE,
    );
  }
}
