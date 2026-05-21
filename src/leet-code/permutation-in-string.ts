import { calculateCharCountMap } from "./min-window-substr";

function areMapsEqual(map1: Map<any, any>, map2: Map<any, any>): boolean {
    if (map1.size !== map2.size) return false;
    for (const [key, value] of map1.entries()) {
        if (!map2.has(key) || map2.get(key) !== value) {
            return false;
        }
    }
    return true;
}


function checkInclusion(s1: string, s2: string): boolean {
    const map = calculateCharCountMap(s1);
    let isPerm = false;
    for(let i = 0; i< s2.length - s1.length; i++) {
        const substr = s2.substring(i, i+ s1.length);
        const tempMap = calculateCharCountMap(substr);
        if(areMapsEqual(map, tempMap)) {
            isPerm = true;
            break;
        }
    }

    return isPerm;
};

console.log(checkInclusion('ab', 'eidboaoo'))