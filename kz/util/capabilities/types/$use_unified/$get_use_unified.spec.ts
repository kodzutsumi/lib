import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsExcluded,
  $AsNullSetting,
  $AsUnified,
  $GetUseUnified,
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

@TestFixture('$GetUseUnified')
class _ {
  @settings.null
  @ShouldBe('the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$GetUseUnified<Settings['null']>, false>(IS_TRUE);
  }

  @settings.null
  @ShouldBe('the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$GetUseUnified<Settings['null'], true>, true>(IS_TRUE);
  }

  @settings.excludes
  @ShouldBe('the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$GetUseUnified<Settings['excludes']>, false>(IS_TRUE);
  }

  @settings.excludes
  @ShouldBe('the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$GetUseUnified<Settings['excludes'], true>, true>(IS_TRUE);
  }

  @settings.includes
  @ShouldBe('the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$GetUseUnified<Settings['includes']>, true>(IS_TRUE);
  }

  @settings.includes
  @ShouldBe('the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$GetUseUnified<Settings['includes'], true>, true>(IS_TRUE);
  }
}
