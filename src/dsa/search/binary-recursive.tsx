const search = (array, num) => {
    const searchRec = (low, high) => {
        let mid = Math.floor((low + high)/2);
        if(array[mid] === num) return mid;
        if(array[mid] <num) {
            return searchRec(mid, high)
        } else {
            return searchRec(low, mid)
        }
    }
    return searchRec(0, array.length);
}

const arr = [3, 7, 12, 18, 21, 29, 34, 42, 49, 53, 60, 68, 75, 83, 91]
console.log(`index: ${search(arr, 83)}`);