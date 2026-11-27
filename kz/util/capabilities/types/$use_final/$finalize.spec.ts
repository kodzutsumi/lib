import { ShouldBe, TestFixture, TestNames } from '@kz/testing/suite';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsFalseFinal,
  $AsFinal,
  $AsRunoff,
  $AsTieFinal,
  $AsTrueFinal,
  $Finalize,
} from '@kz/utils/capabilities';
import { createGroups } from '@kz/testing/utils';

const IS_TRUE = true;

type Settings = {
  asFinal: $AsFinal;
  asRunoff: $AsRunoff;
};

const settings = createGroups<Settings>({
  asFinal: 'settings use $AsFinal',
  asRunoff: 'settings use $AsRunoff',
});

@TestFixture('$Finalize')
class _ {
  @settings.asFinal
  @ShouldBe('true')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<true, Settings['asFinal']>, true>(IS_TRUE);
  }

  @settings.asFinal
  @ShouldBe('false')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<false, Settings['asFinal']>, false>(IS_TRUE);
  }

  @settings.asFinal
  @ShouldBe('boolean')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<boolean, Settings['asFinal']>, boolean>(IS_TRUE);
  }

  @settings.asFinal
  @ShouldBe('true')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<$AsTrueFinal, Settings['asFinal']>, true>(IS_TRUE);
  }

  @settings.asFinal
  @ShouldBe('false')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<$AsFalseFinal, Settings['asFinal']>, false>(IS_TRUE);
  }

  @settings.asFinal
  @ShouldBe('boolean')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<$AsTieFinal, Settings['asFinal']>, boolean>(IS_TRUE);
  }

  @settings.asRunoff
  @ShouldBe('true')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<true, Settings['asRunoff']>, true>(IS_TRUE);
  }

  @settings.asRunoff
  @ShouldBe('false')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<false, Settings['asRunoff']>, false>(IS_TRUE);
  }

  @settings.asRunoff
  @ShouldBe('boolean')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<boolean, Settings['asRunoff']>, boolean>(IS_TRUE);
  }

  @settings.asRunoff
  @ShouldBe('boolean')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<$AsTrueFinal, Settings['asRunoff']>, boolean>(
      IS_TRUE,
    );
  }

  @settings.asRunoff
  @ShouldBe('boolean')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<$AsFalseFinal, Settings['asRunoff']>, boolean>(
      IS_TRUE,
    );
  }

  @settings.asRunoff
  @ShouldBe('boolean')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<$AsTieFinal, Settings['asRunoff']>, boolean>(
      IS_TRUE,
    );
  }
}
