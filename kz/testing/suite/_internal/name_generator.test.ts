import {
  TestFixture,
  TestNames,
} from '@kz/testing/suite';
import { createTakes } from '@kz/testing/utils';
import { assertEquals } from '@std/assert';


import { nameGenerator } from './mod.ts';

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

@TestFixture('nameGenerator')
class _ {  
  @takes.default.Should('generate default test name')
  [TestNames.new](): void {
    const testName = nameGenerator(inputs.default);

    assertEquals(testName.next().value, 'test#0');
    assertEquals(testName.next().value, 'test#1');
    assertEquals(testName.next().value, 'test#2');
  }

  @takes.empty.Should('generate default test name')
  [TestNames.new](): void {
    const testName = nameGenerator(inputs.empty);

    assertEquals(testName.next().value, 'test#0');
    assertEquals(testName.next().value, 'test#1');
    assertEquals(testName.next().value, 'test#2');
  }
  
  @takes.prefix.Should('generate test names with custom prefix')
  [TestNames.new](): void {
    const testName = nameGenerator(inputs.prefix);
    assertEquals(testName.next().value, 'example#0');
    assertEquals(testName.next().value, 'example#1');
    assertEquals(testName.next().value, 'example#2');
  }

  @takes.offset.Should('generate test names with custom offset')
  [TestNames.new](): void {
    const testName = nameGenerator(inputs.offset);
    assertEquals(testName.next().value, 'test#10');
    assertEquals(testName.next().value, 'test#11');
    assertEquals(testName.next().value, 'test#12');
  }

  @takes.delimiter.Should('generate test names with custom delimiter')
  [TestNames.new](): void {
    const testName = nameGenerator(inputs.delimiter);
    assertEquals(testName.next().value, 'test@0');
    assertEquals(testName.next().value, 'test@1');
    assertEquals(testName.next().value, 'test@2');
  }

  @takes.prefixOffset.Should('generate test names with custom prefix and offset')
  [TestNames.new](): void {
    const testName = nameGenerator(inputs.prefixOffset);
    assertEquals(testName.next().value, 'example#10');
    assertEquals(testName.next().value, 'example#11');
    assertEquals(testName.next().value, 'example#12');
  }
  
  @takes.prefixDelimiter.Should('generate test names with custom prefix and delimiter')
  [TestNames.new](): void {
    const testName = nameGenerator(inputs.prefixDelimiter);
    assertEquals(testName.next().value, 'example@0');
    assertEquals(testName.next().value, 'example@1');
    assertEquals(testName.next().value, 'example@2');
  }

  @takes.offsetDelimiter.Should('generate test names with custom offset and delimiter')
  [TestNames.new](): void {
    const testName = nameGenerator(inputs.offsetDelimiter);
    assertEquals(testName.next().value, 'test@10');
    assertEquals(testName.next().value, 'test@11');
    assertEquals(testName.next().value, 'test@12');
  }

  @takes.all.Should('generate test names with all custom options')
  [TestNames.new](): void {
    const testName = nameGenerator(inputs.all);
    assertEquals(testName.next().value, 'example@10');
    assertEquals(testName.next().value, 'example@11');
    assertEquals(testName.next().value, 'example@12');
  }
}