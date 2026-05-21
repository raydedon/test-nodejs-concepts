// const s = "abcabdcbb";
const s = "pwwkew";

const longestSubstringWithoutRepeatingCharacters = (s: string) => {
    let dynamicWindowLength = 1;
    let maxLength = dynamicWindowLength;
    while(dynamicWindowLength <= s.length) {
        for (let j = 0; j < s.length - dynamicWindowLength; j++) {
            const tempWindowString = s.substring(j, dynamicWindowLength+j);
            const charArray = Array.from(tempWindowString);
            const uniqueCharSet = new Set(charArray);
            const uniqueCharString = Array.from(uniqueCharSet).join('');
            if(uniqueCharString.length === dynamicWindowLength) {
                maxLength = dynamicWindowLength;
                break;
            }
        }
        dynamicWindowLength++;
    }
    return maxLength;
}

console.log(longestSubstringWithoutRepeatingCharacters(s));