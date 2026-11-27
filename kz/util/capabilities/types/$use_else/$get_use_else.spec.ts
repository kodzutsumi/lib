import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type { $AsImmutable, $Else, $GetUseElse } from '@kz/utils/capabilities';
import { createGroups } from '@kz/testing/utils';

const IS_TRUE = true;

type Settings = {
  null: null;
  excludes: $AsImmutable;
  includes: $Else<number>;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseElse',
  includes: 'settings include $UseElse',
});

@TestFixture('$GetUseElse')
class _ {
  @settings.null
  @ShouldBe('unknown')
  [TestNames.new](): void {
    assertTypeIs<$GetUseElse<Settings['null']>, unknown>(IS_TRUE);
  }

  @settings.null
  @ShouldBe('true')
  [TestNames.new](): void {
    type $Settings = Settings['null'];

    assertTypeIs<$GetUseElse<$Settings, true>, true>(IS_TRUE);
  }

  @settings.excludes
  @ShouldBe('unknown')
  [TestNames.new](): void {
    assertTypeIs<$GetUseElse<Settings['excludes']>, unknown>(IS_TRUE);
  }

  @settings.excludes
  @ShouldBe('true')
  [TestNames.new](): void {
    type $Settings = Settings['excludes'];

    assertTypeIs<$GetUseElse<$Settings, true>, true>(IS_TRUE);
  }

  @settings.includes
  @ShouldBe('number')
  [TestNames.new](): void {
    assertTypeIs<$GetUseElse<Settings['includes']>, number>(IS_TRUE);
  }

  @settings.includes
  @ShouldBe('number')
  [TestNames.new](): void {
    assertTypeIs<$GetUseElse<Settings['includes'], number>, number>(IS_TRUE);
  }
}
