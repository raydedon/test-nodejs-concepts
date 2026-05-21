// Pad for Animesh Ray - Staff Frontend Engineer

// Write a JS code to determine if the given linked list is a palindrom or not.
// Example : M->A->D->A->M


class NodeInLL {
    public text: string;
    // private left: Node;
    public next?: NodeInLL;

    public constructor(text: string) {
        this.text = text;
    }

    public setNext(next: NodeInLL) {
        this.next = next;
    }
    public setText(text: string) {
        this.text = text;
    }
}


const populateLL = () => {
    const m = new NodeInLL('M');
    const a = new NodeInLL('A');
    m.next = a;
    const k = new NodeInLL('D');
    a.next = k;
    const a2 = new NodeInLL('A');
    k.next = a2;
    const m2 = new NodeInLL('M');
    a2.next = m2;
    return m;
}

const getLinkedListLength = (node: NodeInLL) => {
    let lengthLL = 0;
    let _temp = node;
    while(_temp) {
        console.log(_temp.text);
        lengthLL++;
        if(_temp.next) {
            console.log(' -> ');
        }
        _temp = _temp.next;
    }
    return lengthLL;
}

const getTheMiddleNode = (start: NodeInLL) => {
    let lengthLL = getLinkedListLength(start);
    let _temp = start;

    for(let i = 0; i< Math.floor(lengthLL/2); i++) {
        _temp = _temp.next;
    }
    return _temp.next;
}

/*
 * reverse using recursion
 */
const reverseRec = (middleNode: NodeInLL) => {
    let lastHead;
    const reverseLL = (middleNode: NodeInLL) => {
        if(!middleNode.next) {
            lastHead = middleNode;
            return middleNode;
        }
        const current = middleNode;
        const last = reverseLL(current.next);
        current.next = undefined;
        last.next = current;
        return current;
    }
    reverseLL(middleNode);
    return lastHead;
}

/*
 * reverse using loop
 */
const reverseSequentialLoop = (startNode: NodeInLL) => {
    let prev;
    let curr = startNode;

    while(curr) {
        let fwd = curr.next;
        if(!fwd) return curr;
        curr.next = prev;
        prev = curr;
        curr = fwd;
    }
}

const isPalindrome = (node: NodeInLL) => {
    //M->A->D->A->M
    let _start = node;
    const middle = getTheMiddleNode(_start);
    // let reversedLL = reverseRec(middle);
    let reversedLL = reverseSequentialLoop(middle);

    while(reversedLL) {
        if(_start.text !== reversedLL.text) {
            return false
        }
        _start = _start.next;
        reversedLL = reversedLL.next;
    }

    return true;
}



let _start = populateLL();
console.log(`is Palindrome: ${isPalindrome(_start)}`);