
const mergeSort = (arr) => {

    const recurFun = (low, high): number[] => {
        let m = Math.floor((low+high)/2);
        let lList = [];
        let rList = [];
        if(m-low > 1) {
            lList.push(...recurFun(low, m));
        } else {
            lList.push(arr[low]);
        }

        if(high-m > 1) {
            rList.push(...recurFun(m, high));
        } else {
            rList.push(arr[m]);
        }
        return merge(lList, rList)
    }

    const merge = (lList, rList) => {
        let lIn= 0;
        let rIn= 0;
        let _arr = []
        while(lIn < lList.length && rIn < rList.length) {
            const lData = lList[lIn];
            const rData = rList[rIn];
            if(lData > rData) {
                _arr.push(rData);
                rIn++;
            } else {
                _arr.push(lData);
                lIn++;
            }
        }

        while(lIn < lList.length) {
            _arr.push(lList[lIn++])
        }
        while(rIn < rList.length) {
            _arr.push(rList[rIn++])
        }
        return _arr;
    }
    return recurFun(0, arr.length-1)
}

const mergeSortExp = () => {
    const arr = [34, 7, 23, 32, 5, 62, 42, 12, 6, 71];
    console.log(mergeSort(arr));
}

mergeSortExp();