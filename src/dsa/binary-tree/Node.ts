export class Node {
    constructor(private value: number, private next: Node ) {

    }

    getValue() {
        return this.value;
    }

    getNext() {
        return this.next;
    }

    setNext(next: Node) {
        this.next = next;
    }
}