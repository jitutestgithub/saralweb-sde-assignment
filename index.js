/**
 * @param {Array<[number, number]>} ranges 
 * @param {number} threshold
 * @returns {Array<[number, number]>}
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!ranges || ranges.length === 0) return [];

  ranges.sort((a, b) => a[0] - b[0]);

  const merged = [];
  let current = ranges[0];

  for (let i = 1; i < ranges.length; i++) {
    const [start, end] = ranges[i];
    const [currStart, currEnd] = current;

    if (start <= currEnd + threshold) {
      current[1] = Math.max(currEnd, end);
    } else {
      merged.push(current);
      current = [start, end];
    }
  }

  merged.push(current);

  return merged;
};

module.exports = {
  mergeTimeRanges
};
