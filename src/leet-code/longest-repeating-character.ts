const longestRepeatingCharacterReplacement = (s: string, k: number) => {
    let maxLength = 0;
    let dynamicWindowLength = 1;
    while(dynamicWindowLength <= s.length) {
        for(let i = 0; i < s.length - dynamicWindowLength; i++) {
            const subString = s.substring(i, dynamicWindowLength + i);
            const map = new Map();
            const characterArray = Array.from(subString);
            characterArray.forEach((character) => {
                map.set(character, (map.get(character) || 0) + 1);
            })
            const maxCount = Math.max(...Array.from(map.values()));
            if(dynamicWindowLength - maxCount <= k) {
                maxLength = Math.max(dynamicWindowLength, maxLength);
                break;
            }
        }
        dynamicWindowLength++;
    }
    return maxLength;
}

console.log(longestRepeatingCharacterReplacement("ABAB", 2));