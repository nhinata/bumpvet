import { describe, expect, it } from 'vitest';
import { parseArg } from '../eval/args.js';

describe('parseArg', () => {
  it('reads a positive integer, and undefined when the flag is not given', () => {
    expect(parseArg(['--baseline', '5'], '--baseline')).toBe(5);
    expect(parseArg(['--per-package', '3'], '--baseline')).toBeUndefined();
  });

  // #134: these read as not given, so the default was used.
  it.each(['0', '00', '-0', '', 'abc'])('rejects %j, naming the option', (value) => {
    expect(() => parseArg(['--baseline', value], '--baseline')).toThrow(
      `--baseline: not a positive integer: ${value}`,
    );
  });

  it.each(['-3', '2.5'])('rejects %j, which is not a count', (value) => {
    expect(() => parseArg(['--baseline', value], '--baseline')).toThrow(
      `--baseline: not a positive integer: ${value}`,
    );
  });

  it('rejects the flag without a value', () => {
    expect(() => parseArg(['--per-package'], '--per-package')).toThrow(
      '--per-package needs a positive integer',
    );
  });
});
