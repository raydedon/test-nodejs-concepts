const checkKConstraint = (str: string, k: number) => {
    const map = {'1': 0, '0': 0};
    str.split('').forEach((letter) => {
        map[letter] = map[letter] + 1;
    })
    return !Object.values(map).some((val) => val > k);
}


function countKConstraintSubstrings(s: string, k: number, queries: number[][]): number[] {
    // come up with all possible substrings.
    // filter it via k-containt complaince.
    let answer = [];
    for(let i = 0; i< queries.length; i++) {
        const query = queries[i];
        console.log(`query: ${query}`);
        // "0001111"
        const queriedStr = s.substring(query[0], query[1] + 1);
        /*

        */
        // "0001111"
        let kContraintCompliant = 0;
        for(let windowLength=1; windowLength<queriedStr.length; windowLength++) {
            // check substrings of the queriedStr are k-constraint compliant.
            for(let i = 0; i <= queriedStr.length - windowLength; i++) {
                if(checkKConstraint(queriedStr.substring(i, windowLength + 1), k)) kContraintCompliant++;
            }
        }
        answer.push(kContraintCompliant);
    }
    return answer;
}


console.log(countKConstraintSubstrings("0001111", 2, [[0, 6]]));
