import {
  createTestNameGenerator,
  TestFixture,
  TestNames,
} from '@kz/testing/suite';
import { createTakes } from '@kz/testing/utils';
import { assertEquals } from '@std/assert';

const prefix = 'example';
const offset = 10;
const delimiter = '@';

const inputs = {
  default: undefined,
  empty: {},
  prefix: { prefix },
  offset: { offset },
  delimiter: { delimiter },
  prefixOffset: { prefix, offset },
  prefixDelimiter: { prefix, delimiter },
  offsetDelimiter: { offset, delimiter },
  all: { prefix, offset, delimiter }
};

const takes = createTakes<typeof inputs>({
  default: 'default',
  empty: 'empty',
  prefix: 'with prefix',
  offset: 'with offset',
  delimiter: 'with delimiter',
  prefixOffset: 'with prefix and offset',
  prefixDelimiter: 'with prefix and delimiter',
  offsetDelimiter: 'with offset and delimiter',
  all: 'with all',
});

@TestFixture('createTestNameGenerator')
class _ {  
  @takes.default.Should('generate default test name')
  [TestNames.new](): void {
    const testName = createTestNameGenerator(inputs.default);

    assertEquals(testName.new, 'test#0');
    assertEquals(testName.new, 'test#1');
    assertEquals(testName.new, 'test#2');
  }

  @takes.empty.Should('generate default test name')
  [TestNames.new](): void {
    const testName = createTestNameGenerator(inputs.empty);

    assertEquals(testName.new, 'test#0');
    assertEquals(testName.new, 'test#1');
    assertEquals(testName.new, 'test#2');
  }
  
  @takes.prefix.Should('generate test names with custom prefix')
  [TestNames.new](): void {
    const testName = createTestNameGenerator(inputs.prefix);
    assertEquals(testName.new, 'example#0');
    assertEquals(testName.new, 'example#1');
    assertEquals(testName.new, 'example#2');
  }

  @takes.offset.Should('generate test names with custom offset')
  [TestNames.new](): void {
    const testName = createTestNameGenerator(inputs.offset);
    assertEquals(testName.new, 'test#10');
    assertEquals(testName.new, 'test#11');
    assertEquals(testName.new, 'test#12');
  }

  @takes.delimiter.Should('generate test names with custom delimiter')
  [TestNames.new](): void {
    const testName = createTestNameGenerator(inputs.delimiter);
    assertEquals(testName.new, 'test@0');
    assertEquals(testName.new, 'test@1');
    assertEquals(testName.new, 'test@2');
  }

  @takes.prefixOffset.Should('generate test names with custom prefix and offset')
  [TestNames.new](): void {
    const testName = createTestNameGenerator(inputs.prefixOffset);
    assertEquals(testName.new, 'example#10');
    assertEquals(testName.new, 'example#11');
    assertEquals(testName.new, 'example#12');
  }
  
  @takes.prefixDelimiter.Should('generate test names with custom prefix and delimiter')
  [TestNames.new](): void {
    const testName = createTestNameGenerator(inputs.prefixDelimiter);
    assertEquals(testName.new, 'example@0');
    assertEquals(testName.new, 'example@1');
    assertEquals(testName.new, 'example@2');
  }

  @takes.offsetDelimiter.Should('generate test names with custom offset and delimiter')
  [TestNames.new](): void {
    const testName = createTestNameGenerator(inputs.offsetDelimiter);
    assertEquals(testName.new, 'test@10');
    assertEquals(testName.new, 'test@11');
    assertEquals(testName.new, 'test@12');
  }

  @takes.all.Should('generate test names with all custom options')
  [TestNames.new](): void {
    const testName = createTestNameGenerator(inputs.all);
    assertEquals(testName.new, 'example@10');
    assertEquals(testName.new, 'example@11');
    assertEquals(testName.new, 'example@12');
  }
}