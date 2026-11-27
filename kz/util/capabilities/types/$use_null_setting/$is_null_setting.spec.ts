import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsImmutable,
  $AsNullSetting,
  $IsNullSetting,
} from '@kz/utils/capabilities';
import { createGroups } from '@kz/testing/utils';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  nonNull: $AsImmutable;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  nonNull: 'settings are not null',
});

@TestFixture('$IsNullSetting')
class _ {
  @settings.null
  @ShouldBe('true')
  [TestNames.new](): void {
    assertTypeIs<$IsNullSetting<Settings['null']>, true>(IS_TRUE);
  }

  @settings.nonNull
  @ShouldBe('false')
  [TestNames.new](): void {
    assertTypeIs<$IsNullSetting<Settings['nonNull']>, false>(IS_TRUE);
  }
}
