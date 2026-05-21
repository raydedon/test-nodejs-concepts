export const calculateCharCountMap = (s: string): Map<string, number> => {
    const charCountMap = new Map<string, number>();
    for (const char of s) {
        charCountMap.set(char, (charCountMap.get(char) || 0) + 1);
    }
    return charCountMap;
}

const checkIfSuperSet = (superSetMap: Map<string, number>, childMap: Map<string, number>): boolean => {
    let isSuperSet = true;
    for(const key of childMap.keys())
        if(!(superSetMap.has(key) && superSetMap.get(key) >= childMap.get(key))) {
           isSuperSet = false;     
            break;
        } else {
            continue;
        }
    return isSuperSet;
}

const minWindowSubstring = (s: string, t: string): string => {
    if(s.length < t.length) return '';
    let minLength = t.length;
    let minWindowStr = '';
    const orgCharCountMap = calculateCharCountMap(t);
    while(minLength <= s.length) {
        for(let i =0; i <= s.length - minLength; i++) {
            const tempSubStr = s.substring(i, i+minLength);
            const tempCharCountMap = calculateCharCountMap(tempSubStr);
            if(checkIfSuperSet(tempCharCountMap, orgCharCountMap)) {
                minWindowStr = tempSubStr;
                break;
            }
        }
        if(minWindowStr !== '') {
            break;
        }
        minLength++;    
    }
    return minWindowStr;
}

console.log(minWindowSubstring('a', 'aa'));