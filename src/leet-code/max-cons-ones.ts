import { calculateCharCountMap } from "./min-window-substr";

function findMaxConsecutiveOnes(nums: number[]): number {
    let windowLength = nums.length;
    let maxSubArrayLength = 1;
    const numsArray = nums.join('');
    while(windowLength > 1) {
        for(let i = 0; i <= numsArray.length - windowLength; i++) {
            const subStr = numsArray.substring(i, i+windowLength);
            const map = calculateCharCountMap(subStr);
            if(map.size === 1 && map.has('1')) {
                console.log(subStr);
                maxSubArrayLength = Math.max(maxSubArrayLength, subStr.length);
            }
        }
        windowLength--;
    }
    return maxSubArrayLength;
};

console.log(findMaxConsecutiveOnes([1,1,0,1,1,1]))