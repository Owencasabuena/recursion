import { mergeSort } from "./merge_sort.js";

test('merge sort with no elements', () => {
    expect(mergeSort([])).toEqual([]);
});

test('merge sort with one element', () => {
    expect(mergeSort([73])).toEqual([73]);
});

test('merge sort with sorted elements', () => {
    expect(mergeSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
});


test('merge sort with unsorted elements', () => {
    expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});
