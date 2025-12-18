const nums = [2, 7, 11, 15];

const twoSum = (nums, target) => {
  const map = new Map();
  for (const [index, value] of nums.entries()) {
    const remainder = target - value;
    const existingValueIndex = map.get(remainder);
    if (existingValueIndex !== undefined) {
      return [existingValueIndex, index];
    } else {
      map.set(value, index);
    }
  }
  return [];
};

console.log(twoSum(nums, 9));
