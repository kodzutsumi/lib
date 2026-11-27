import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsDeep,
  $AsNullSetting,
  $AsShallow,
  $IsDeep,
  $LevelOf,
} from '@kz/utils/capabilities';
import { createGroups } from '@kz/testing/utils';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  deep: $AsDeep;
  hasDepth: $LevelOf<1>;
  shallow: $AsShallow;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  deep: '$AsDeep',
  hasDepth: '$LevelOf<1>',
  shallow: '$AsShallow',
});

@TestFixture('$IsDeep')
class _ {
  @settings.null
  @ShouldBe('false')
  [TestNames.new](): void {
    assertTypeIs<$IsDeep<Settings['null']>, false>(IS_TRUE);
  }

  @settings.deep
  @ShouldBe('true')
  [TestNames.new](): void {
    assertTypeIs<$IsDeep<Settings['deep']>, true>(IS_TRUE);
  }

  @settings.hasDepth
  @ShouldBe('true')
  [TestNames.new](): void {
    assertTypeIs<$IsDeep<Settings['hasDepth']>, true>(IS_TRUE);
  }

  @settings.shallow
  @ShouldBe('false')
  [TestNames.new](): void {
    assertTypeIs<$IsDeep<Settings['shallow']>, false>(IS_TRUE);
  }
}
