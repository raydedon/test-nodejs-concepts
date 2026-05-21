// class StreamChecker {
//     constructor(words: string[]) {

//     }

//     query(letter: string): boolean {

//     }
// }
class StreamChecker {
    private trie: TrieNode;
    private stream: string[];

    constructor(words: string[]) {
        this.trie = new TrieNode();
        this.stream = [];

        for (const word of words) {
            let node = this.trie;
            // Insert the reversed word into the trie
            for (let i = word.length - 1; i >= 0; i--) {
                const char = word[i];
                if (!node.children[char]) {
                    node.children[char] = new TrieNode();
                }
                node = node.children[char];
            }
            node.isEnd = true;
        }
    }

    query(letter: string): boolean {
        this.stream.push(letter);
        let node = this.trie;

        // Traverse the trie based on the current stream in reverse
        for (let i = this.stream.length - 1; i >= 0; i--) {
            const char = this.stream[i];
            if (!node.children[char]) {
                return false;
            }
            node = node.children[char];
            if (node.isEnd) {
                return true;
            }
        }
        return false;
    }
}

class TrieNode {
    public children: { [key: string]: TrieNode };
    public isEnd: boolean;

    constructor() {
        this.children = {};
        this.isEnd = false;
    }
}

/**
 * Your StreamChecker object will be instantiated and called as such:
 * var obj = new StreamChecker(words)
 * var param_1 = obj.query(letter)
 */

const streamChecker = new StreamChecker(["cd", "f", "kl"]);
console.log(streamChecker.query("a")); // return False
console.log(streamChecker.query("b")); // return False
console.log(streamChecker.query("c")); // return False
console.log(streamChecker.query("d")); // return True, because 'cd' is in the wordlist
console.log(streamChecker.query("e")); // return False
console.log(streamChecker.query("f")); // return True, because 'f' is in the wordlist
streamChecker.query("g"); // return False
streamChecker.query("h"); // return False
streamChecker.query("i"); // return False
streamChecker.query("j"); // return False
streamChecker.query("k"); // return False
streamChecker.query("l"); // return True, because 'kl' is in the wordlist

