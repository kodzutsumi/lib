import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsExcluded,
  $AsLoose,
  $AsNullSetting,
  $AsStrict,
  $PickUseStrict,
} from '@kz/utils/capabilities';
import { createGroups } from '@kz/testing/utils';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  excludes: $AsExcluded;
  includes: $AsStrict;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseStrict',
  includes: 'settings include $UseStrict',
});

@TestFixture('$PickUseStrict')
class _ {
  @settings.null
  @ShouldBe('the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseStrict<Settings['null']>, $AsLoose>(IS_TRUE);
  }

  @settings.null
  @ShouldBe('the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseStrict<Settings['null'], true>, $AsStrict>(IS_TRUE);
  }

  @settings.excludes
  @ShouldBe('the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseStrict<Settings['excludes']>, $AsLoose>(IS_TRUE);
  }

  @settings.excludes
  @ShouldBe('the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseStrict<Settings['excludes'], true>, $AsStrict>(
      IS_TRUE,
    );
  }

  @settings.includes
  @ShouldBe('the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseStrict<Settings['includes']>, $AsStrict>(IS_TRUE);
  }

  @settings.includes
  @ShouldBe('the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseStrict<Settings['includes'], true>, $AsStrict>(
      IS_TRUE,
    );
  }
}
