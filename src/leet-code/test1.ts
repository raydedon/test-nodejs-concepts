let nums = [2, 1, 5, 1, 3, 2];
let k = 3;

const maxSum = (nums: number[], k: number) => {
    let maxSum = 0;
    for(let i = 0; i < nums.length - k + 1; i++) {
        let sum = 0;
        for(let j = i; j < i + k; j++) {
            sum += nums[j];
        }
        maxSum = Math.max(maxSum, sum);
    }
    return maxSum;
}

console.log(maxSum(nums, k));
