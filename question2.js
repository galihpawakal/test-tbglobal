
function findCombinations(numbers, target) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    throw new Error("Input must be a non-empty array.");
  }

  const result = [];
  const sorted = [...numbers].sort((a, b) => a - b);
  function backtrack(start, currentSum, path) {
    if (currentSum === target) {
      result.push([...path]);
      return;
    }

    if (currentSum > target) {
      return;
    }

    for (let i = start; i < sorted.length; i++) {
      const value = sorted[i];

      path.push(value);
      backtrack(i + 1, currentSum + value, path);
      path.pop(); 
    }
  }

  backtrack(0, 0, []);
  return result;
}

const array = [5, 6, 14, 15, 18, 20, 10, 4, 3, 9, 13];
const K = 40;

const combinations = findCombinations(array, K);

console.log("Combinations that sum to", K);
combinations.forEach((combo) => {
  console.log(combo, "=", combo.reduce((a, b) => a + b, 0));
});