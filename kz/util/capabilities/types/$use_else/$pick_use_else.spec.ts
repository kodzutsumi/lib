import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsImmutable,
  $AsNullSetting,
  $Else,
  $PickUseElse,
} from '@kz/utils/capabilities';
import { createGroups } from '@kz/testing/utils';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  excludes: $AsImmutable;
  includes: $Else<string>;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseElse',
  includes: 'settings include $UseElse',
});

@TestFixture('$PickUseElse')
class _ {
  @settings.null
  @ShouldBe('the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseElse<Settings['null']>, $Else>(IS_TRUE);
  }

  @settings.null
  @ShouldBe('the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseElse<Settings['null'], true>, $Else<true>>(IS_TRUE);
  }

  @settings.excludes
  @ShouldBe('the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseElse<Settings['excludes']>, $Else>(IS_TRUE);
  }

  @settings.excludes
  @ShouldBe('the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseElse<Settings['excludes'], true>, $Else<true>>(
      IS_TRUE,
    );
  }

  @settings.includes
  @ShouldBe('the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseElse<Settings['includes']>, $Else<string>>(IS_TRUE);
  }

  @settings.includes
  @ShouldBe('the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseElse<Settings['includes'], true>, $Else<string>>(
      IS_TRUE,
    );
  }
}
