import { calculateCharCountMap } from "./min-window-substr";

function longestSubarray(nums: number[]): number {
    const numArray = nums.join('');
    let maxSubArrayLength = numArray.length;
    let finalMaxSubArrayLength = 0
    while(maxSubArrayLength > 0) {
        for(let i = 0; i<= nums.length - maxSubArrayLength; i++) {
            const substr = numArray.substring(i, i + maxSubArrayLength);
            const map = calculateCharCountMap(substr);
            if(Array.from(map.keys()).length < 3 && map.has('0') && map.has('1') && map.get('0') === 1) {
                finalMaxSubArrayLength = maxSubArrayLength;
                break;
            }
        }
        if(finalMaxSubArrayLength) break;
        maxSubArrayLength--;
    }
    return finalMaxSubArrayLength;
}

console.log(longestSubarray([0,1,1,1,0,1,1,0,1]))