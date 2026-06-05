export function mergeSort(array) {
    const sortedArray = []; 
    if(array.length <= 1) { return array }

    const middleIndex = (Math.floor(array.length / 2));
    const halfLeft = array.slice(0, middleIndex);
    const halfRight = array.slice(middleIndex);

    const sortedLeft = mergeSort(halfLeft);
    const sortedRight = mergeSort(halfRight);

    function merge(left, right) {
        const sortedArray = [];

        let i = 0;
        let j = 0;

        while(i < left.length && j < right.length) {
            if(left[i] < right[j]) {
                sortedArray.push(left[i]);
                i++;
            } else {
                sortedArray.push(right[j]);
                j++;
            }
        }
        
        while (i < left.length) {
            sortedArray.push(left[i]);
            i++;
        }

        while (j < right.length) {
            sortedArray.push(right[j]);
            j++;
        }

        return sortedArray;
    }

    return merge(sortedLeft, sortedRight)
}