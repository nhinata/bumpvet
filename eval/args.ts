/**
 * A numeric command-line option, as `--flag 5`: undefined when the flag is
 * not given. Any other value than a positive integer in digits is an error:
 * the options are counts passed to `slice(-n)`, where 0 would mean all.
 */
export function parseArg(argv: readonly string[], flag: string): number | undefined {
  const at = argv.indexOf(flag);
  if (at === -1) return undefined;
  const value = argv[at + 1];
  if (value === undefined) throw new Error(`${flag} needs a positive integer`);
  if (!/^\d+$/.test(value) || !(Number(value) > 0))
    throw new Error(`${flag}: not a positive integer: ${value}`);
  return Number(value);
}
