import {constructTree, Node} from './dfs/tree-traversal'

const resultArr = [];
class Queue<T> {
    private items: T[] = [];

    enqueue(item: T) {
        this.items.push(item);
    }

    dequeue(): T | undefined {
        return this.items.shift();
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }

    size(): number {
        return this.items.length;
    }

    peek(): T | undefined {
        return this.items[0];
    }
}

const breadthFirstTraversal = (node: Node<any> | null): void => {
    const queue = new Queue<Node<any>>();
    queue.enqueue(node);
    while(queue.size()) {
        const tempNode = queue.dequeue();
        tempNode.left && queue.enqueue(tempNode.left);
        tempNode.right && queue.enqueue(tempNode.right);
        resultArr.push(tempNode.value);
    }
}

const multiply = constructTree();

breadthFirstTraversal(multiply);

console.log(resultArr.join(' '));