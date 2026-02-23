
function findLongestConsecutive(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    throw new Error("Input must be a non-empty array.");
  }

  const uniqueNumbers = new Set(numbers);
  let longestLength = 0;
  let bestStart = null;

  for (const num of uniqueNumbers) {
    if (!uniqueNumbers.has(num - 1)) {
      let current = num;
      let length = 1;

      while (uniqueNumbers.has(current + 1)) {
        current++;
        length++;
      }

      if (length > longestLength) {
        longestLength = length;
        bestStart = num;
      }
    }
  }

  if (bestStart === null) {
    return [];
  }

  const result = [];
  for (let i = 0; i < longestLength; i++) {
    result.push(bestStart + i);
  }

  return result;
}

const input = [100, 4, 200, 10, 3, 8, 2, 5, 6];

const output = findLongestConsecutive(input);

console.log("Input:", input);
console.log("Longest Consecutive Subarray:", output);