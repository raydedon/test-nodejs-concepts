import { calculateCharCountMap } from "./min-window-substr";
function subarraysWithKDistinct(nums: number[], k: number): number {
    let windowLength = k;
    let totalSubarrays = 0;
    const numsArray = nums.join('');
    while(windowLength < numsArray.length) {
        for(let i = 0; i <= numsArray.length - windowLength; i++) {
            const subStr = numsArray.substring(i, i+windowLength);
            const map = calculateCharCountMap(subStr);
            if(map.size === k) {
                console.log(subStr);
                totalSubarrays++;
            }
        }
        windowLength++;
    }
    return totalSubarrays;
}

console.log(subarraysWithKDistinct([1,2,1,2,3], 2));