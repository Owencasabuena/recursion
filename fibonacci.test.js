import { fibs, fibsRec } from "./fibonacci.js";


test('fibonnaci without recursion step 1', () => {
    expect(fibs(2)).toEqual([0, 1]);
});

test('fibonnaci without recursion step 2', () => {
    expect(fibs(3)).toEqual([0, 1, 1]);
});


test('fibonnaci with recursion step 1', () => {
    expect(fibsRec(3)).toEqual([0, 1, 1]);
});


test('fibonnaci with recursion step 2', () => {
    expect(fibsRec(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});