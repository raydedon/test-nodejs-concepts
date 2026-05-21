const search = (array, num) => {
    let low = 0, high = array.length;
    while(low < high) {
        let mid = Math.floor((low + high)/2);
        console.log(`low: ${low}, mid: ${mid}, high: ${high}`);
        if(array[mid] === num) return mid;
        if(array[mid] <num) {
            low = mid;
        } else {
            high = mid;
        }
    }
    return -1;
}

const arr = [3, 7, 12, 18, 21, 29, 34, 42, 49, 53, 60, 68, 75, 83, 91]
console.log(`index: ${search(arr, 83)}`);