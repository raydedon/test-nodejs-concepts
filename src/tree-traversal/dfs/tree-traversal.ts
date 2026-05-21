export class Node<T> {
    value: T;
    left: Node<T> | null;
    right: Node<T> | null;

    constructor(value: any, left: Node<T> | null = null, right: Node<T> | null = null) {
        this.value = value;
        this.left = left;
        this.right = right;
    }
}

export const constructTree = () => {
    const n3 = new Node(3);
    const n5 = new Node(5);
    const n10 = new Node(10);
    const n2 = new Node(2);
    
    // Sub-expressions
    const plus = new Node('+', n3, n5);      // (3 + 5)
    const minus = new Node('-', n10, n2);    // (10 - 2)
    
    // Root
    return new Node('*', plus, minus);
}

// Root
const multiply = constructTree();

const array = [];
const postfixTraversal = (node: Node<any> | null): void => {
    if (!node) return;
    postfixTraversal(node.left);
    postfixTraversal(node.right);
    array.push(node.value);
}

const infixTraversal = (node: Node<any> | null): void => {
    if (!node) return;
    infixTraversal(node.left);
    array.push(node.value);
    infixTraversal(node.right);
}

const prefixTraversal = (node: Node<any> | null): void => {
    if (!node) return;
    array.push(node.value);
    prefixTraversal(node.left);
    prefixTraversal(node.right);
}

const prefixTraversalIt = <T>(node: Node<T> | null): void => {
    if (!node) return;
    const stackArray: Array<Node<T>> = [];
    let tempNode: Node<T> = node;
    while(tempNode || stackArray.length > 0) {
        while(tempNode) {
            array.push(tempNode.value);
            stackArray.push(tempNode);
            tempNode = tempNode.left; 
        }
        
        tempNode = stackArray.pop();
        tempNode = tempNode.right;
    }
    console.log(array.join(' '));
}

const infixTraversalIt = <T>(node: Node<T> | null): void => {
    if (!node) return;
    const stackArray: Array<Node<T>> = [];
    let tempNode: Node<T> = node;
    while(tempNode || stackArray.length > 0) {
        while(tempNode) {
            stackArray.push(tempNode);
            tempNode = tempNode.left; 
        }
        
        tempNode = stackArray.pop();
        tempNode = tempNode.right;
        array.push(tempNode.value);
    }
    console.log(array.join(' '));
}

const postfixTraversalIt = <T>(node: Node<T> | null): void => {
    if (!node) return;
    const stackArray: Array<Node<T>> = [];
    let tempNode: Node<T> = node;
    const visitedNodes = new Set();
    while(tempNode || stackArray.length > 0) {
        while(tempNode.left && !visitedNodes.has(tempNode.left.value)) {
            stackArray.push(tempNode);
            tempNode = tempNode.left; 
        }
        if(tempNode.right && !visitedNodes.has(tempNode.right.value)) {
            stackArray.push(tempNode);
            tempNode = tempNode.right;
            continue;
        } else {
            array.push(tempNode.value);
            visitedNodes.add(tempNode.value);
            tempNode = stackArray.pop();
        }
    }
    console.log(array.join(' '));
}

postfixTraversalIt(multiply);
//infixTraversal(multiply);
//prefixTraversal(multiply);

