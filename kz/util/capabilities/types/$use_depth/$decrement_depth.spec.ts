import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeHas } from '@kz/testing/types';

import type {
  $AsDeep,
  $AsNullSetting,
  $AsShallow,
  $DecrementDepth,
  $LevelOf,
} from '@kz/utils/capabilities';
import { createGroups } from '@kz/testing/utils';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  deep: $AsDeep;
  level1: $LevelOf<1>;
  level2: $LevelOf<2>;
  level3: $LevelOf<3>;
  level4: $LevelOf<4>;
  level5: $LevelOf<5>;
  level6: $LevelOf<6>;
  level7: $LevelOf<7>;
  level8: $LevelOf<8>;
  level9: $LevelOf<9>;
  level10: $LevelOf<10>;
  shallow: $AsShallow;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  deep: '$AsDeep',
  level1: '$LevelOf<1>',
  level2: '$LevelOf<2>',
  level3: '$LevelOf<3>',
  level4: '$LevelOf<4>',
  level5: '$LevelOf<5>',
  level6: '$LevelOf<6>',
  level7: '$LevelOf<7>',
  level8: '$LevelOf<8>',
  level9: '$LevelOf<9>',
  level10: '$LevelOf<10>',
  shallow: '$AsShallow',
});

@TestFixture('$DecrementDepth')
class _ {
  @settings.null
  @ShouldBe('false')
  [TestNames.new](): void {
    assertTypeHas<$DecrementDepth<Settings['null']>, $AsShallow>(IS_TRUE);
  }

  @settings.deep
  @ShouldBe('true')
  [TestNames.new](): void {
    assertTypeHas<$DecrementDepth<Settings['deep']>, $LevelOf<9>>(IS_TRUE);
  }

  @settings.level1
  @ShouldBe('true')
  [TestNames.new](): void {
    assertTypeHas<$DecrementDepth<Settings['level1']>, $AsShallow>(IS_TRUE);
  }

  @settings.level2
  @ShouldBe('true')
  [TestNames.new](): void {
    assertTypeHas<$DecrementDepth<Settings['level2']>, $LevelOf<1>>(IS_TRUE);
  }

  @settings.level3
  @ShouldBe('true')
  [TestNames.new](): void {
    assertTypeHas<$DecrementDepth<Settings['level3']>, $LevelOf<2>>(IS_TRUE);
  }

  @settings.level4
  @ShouldBe('true')
  [TestNames.new](): void {
    assertTypeHas<$DecrementDepth<Settings['level4']>, $LevelOf<3>>(IS_TRUE);
  }

  @settings.level5
  @ShouldBe('true')
  [TestNames.new](): void {
    assertTypeHas<$DecrementDepth<Settings['level5']>, $LevelOf<4>>(IS_TRUE);
  }

  @settings.level6
  @ShouldBe('true')
  [TestNames.new](): void {
    assertTypeHas<$DecrementDepth<Settings['level6']>, $LevelOf<5>>(IS_TRUE);
  }

  @settings.level7
  @ShouldBe('true')
  [TestNames.new](): void {
    assertTypeHas<$DecrementDepth<Settings['level7']>, $LevelOf<6>>(IS_TRUE);
  }

  @settings.level8
  @ShouldBe('true')
  [TestNames.new](): void {
    assertTypeHas<$DecrementDepth<Settings['level8']>, $LevelOf<7>>(IS_TRUE);
  }

  @settings.level9
  @ShouldBe('true')
  [TestNames.new](): void {
    assertTypeHas<$DecrementDepth<Settings['level9']>, $LevelOf<8>>(IS_TRUE);
  }

  @settings.level10
  @ShouldBe('true')
  [TestNames.new](): void {
    assertTypeHas<$DecrementDepth<Settings['level10']>, $LevelOf<9>>(IS_TRUE);
  }

  @settings.shallow
  @ShouldBe('false')
  [TestNames.new](): void {
    assertTypeHas<$DecrementDepth<Settings['shallow']>, $AsShallow>(IS_TRUE);
  }
}
