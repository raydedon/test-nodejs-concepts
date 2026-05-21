import {Node} from './Node';

/*
* child can be calculated by
 */

const linkedListify = (arrArg: number[]): Node => {
    const i = 0;
    let prev = null;
    let head = null;
    arrArg.forEach((el, index) => {
        const n = new Node(el, null);
        if(index === 0) {
            head = n;
        } else {
            prev.setNext(n);
        }
        prev = n;
    })

    return head;
}

const heapifyWhileAppending = (arrArg: number[]) => {
   const tempHeap = [];
   let i = 0;
   while(i < arrArg.length) {
       tempHeap.push(arrArg[i]);
       validateHeap(tempHeap);
       i++;
   }

   return tempHeap;
}

const heapify = (heapArr: number[]) => {
    if(heapArr.length <= 1) return;
    let i = 0;

    while(i < heapArr.length) {
        const leftChildIndex = getChildIndex(i);
        const rightChildIndex = leftChildIndex+1;
        let greatestChildIndex = leftChildIndex;
        if(leftChildIndex > heapArr.length - 1) break;
        if(leftChildIndex <= heapArr.length-1 && rightChildIndex <= heapArr.length-1) {
            const leftChild = heapArr[leftChildIndex];
            const rightChild = heapArr[rightChildIndex];
            greatestChildIndex = leftChild > rightChild ? leftChildIndex : rightChildIndex;
        }
        const _temp = heapArr[i];
        heapArr[i] = heapArr[greatestChildIndex];
        heapArr[greatestChildIndex] = _temp;
        i = greatestChildIndex;
    }


}

const validateHeap = (arrArg: number[]) => {
    let i = arrArg.length;
    if(i < 2) return;
    while(i > -1) {
        let curIndex = i-1;
        if(curIndex < 0) break;
        const parentIndex = getParentIndex(curIndex);
        if(arrArg[curIndex] > arrArg[parentIndex]) {
            const temp = arrArg[parentIndex];
            arrArg[parentIndex] = arrArg[curIndex];
            arrArg[curIndex] = temp;
        }
        i = parentIndex;
    }
}

const getParentIndex = (i: number) => {
    const parent = i%2 === 0 ? (i-2)/2 : (i - 1)/2;
    return parent > -1 ? parent : -1;
}

const getChildIndex = (i: number) => {
    return i*2+1;
}



const listifyExp = () => {
    const arr = [42, 7, 58, 13, 91, 36, 24, 87, 53, 19, 67, 12, 31, 75, 4];
    let listHead: Node = linkedListify(arr);
    while(listHead != null) {
        console.log(listHead.getValue());
        listHead = listHead.getNext();
    }
}

const heapExp = () => {
    const heapArray = heapifyWhileAppending([15, 10, 30, 25, 40, 50, 35, 20, 45, 5]);
    console.log(heapArray);
}

const heapSort = (heapArr: number[]) => {
    let i = 0;
    const sortedArray = []
    while( heapArr.length > 0) {
        sortedArray.push(heapArr[0]);
        if(heapArr.length === 1) {
            break;
        }
        heapArr[0] = heapArr.pop();
        heapify(heapArr);
    }
    return sortedArray;
}

const heapSortExp = () => {
    const heapArr = heapifyWhileAppending([15, 10, 30, 25, 40, 50, 35, 20, 45, 5]);
    console.log(heapArr);
    console.log(heapSort(heapArr));
}

heapSortExp();

