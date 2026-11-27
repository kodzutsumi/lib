import {
  Should,
  type TestData,
  TestFixture,
  TestGroup,
  TestIteration,
  TestNames,
} from '@kz/testing/suite';
import { assertEquals } from '@std/assert';

@TestFixture('TestNames')
class _ {
  // TestName index = 0
  @TestGroup('new')
  @TestIteration(5)
  @Should('increment on each use')
  [TestNames.new]({ iteration }: TestData): void {
    // TestName index increments from 2 after each pass
    assertEquals(TestNames.new, `test#${iteration.index + 2}`);
  }
  // TestName index = 1

  @TestGroup('new')
  @Should('be unique')
  [TestNames.new](): void {
    assertEquals(TestNames.new, `test#7`);
  }
  // TestName index = 2
}