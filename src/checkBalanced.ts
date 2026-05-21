
const map = {
    '[': ']',
    '{': '}',
    '(': ')'
}

const isBalanced =(str: string) => {
    const arr: Array<string> = [];
    const closingBraces = new Set(Object.values(map));
    const openingBraces = new Set(Object.keys(map));

    for(let i=0; i< str.length; i++) {
        const char = str[i];
        if(openingBraces.has(char)) {
            // if it is an opening bracket push
            arr.push(char);
        } else {
            // if it is a closing bracket
            if(arr.length === 0) {
                return false;
            } else {
              const lastCharPushed = arr.pop();
              if(map[lastCharPushed] !== char) return false;
            }
        }
    }
    return !arr.length
}


/*
Input: exp = “[()]{}{[()()]()}”
Output: Balanced

Input: exp = “[(])”
Output: Not Balanced
*/
console.log(`is [()]{}{[()()]()} balanced: ${isBalanced('[()]{}{[()()]()}')}`);
console.log(`is [(]) balanced: ${isBalanced('[(])')}`);
