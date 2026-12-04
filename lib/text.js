// Keeps the last two words of a string together (a non-breaking space between
// them), so no line of text ends with a single word on its own.
//
// Skipped when there is nothing to balance (two words or fewer), or when the
// glued pair is longer than `maxPair` characters. Card titles pass a small
// limit, because a long pair like "Continuous Improvement" cannot fit a narrow
// card and would overflow instead of wrapping.
export function keep(text, maxPair = Infinity) {
  const words = text.trim().split(/\s+/);
  if (words.length < 3) return text;
  if (words.slice(-2).join(" ").length > maxPair) return text;
  return text.replace(/ (\S+)$/, " $1");
}
