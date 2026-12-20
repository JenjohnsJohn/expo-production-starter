module.exports = function split(cents, count) {
  if (!Number.isSafeInteger(cents) || cents < 0 ||
      !Number.isInteger(count) || count < 1 || count > 100)
    throw new RangeError("Enter a nonnegative amount and 1–100 diners");
  const base = Math.floor(cents / count);
  return Array.from({length: count}, (_, i) => base + Number(i < cents % count));
};
