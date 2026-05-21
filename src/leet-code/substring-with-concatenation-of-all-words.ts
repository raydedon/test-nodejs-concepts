import { calculateCharCountMap } from "./min-window-substr";
function findSubstring(s: string, words: string[]): number[] {
    const indexes: Array<number> = [];
    let newWord = s;
    let totalLengtsOfWords = 0;
    words.forEach((word, index) => {
        totalLengtsOfWords += word.length;
        const arr = newWord.split(word);
        newWord = arr.join(index.toString());
    })
    for(let i =0; i<= newWord.length - words.length; i++) {
        const substr = newWord.substring(i, i+words.length);
        const map = calculateCharCountMap(substr);
        if(map.size === words.length) {
            let totalKeysPresent = 0;
            for(let i = 0; i< words.length; i++) {
                if(map.has(''+i)) totalKeysPresent++;
            }
            if(totalKeysPresent === map.size) {

                indexes.push(i);
            }
        }
    }

    return indexes.map((val, index) => {
        if(index === 0) return 0;
        return val + (totalLengtsOfWords - words.length)*index;
    })
};

console.log(findSubstring('barfoothefoobarmanklmnobarfoothefoobarman', ['foo','bar']))