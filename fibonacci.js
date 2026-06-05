// [0, 1, 1, 2, 3, 5, 8, 13]

export function fibs(n) {
    const sequence = [0, 1];

    for (let  i = 2; i < n; i++) {
        const lastRow = sequence[sequence.length - 1];
        const currentRow = sequence[sequence.length - 2];
        const nextRow = currentRow + lastRow;
        sequence.push(nextRow);
    }

    return sequence;
}

export function fibsRec(n) {
    if (n === 1) {return [0]}
    if (n === 2) {return [0, 1]}
    const sequence = fibsRec(n - 1);
    const lastElement = sequence[sequence.length - 1];
    const secondToLastElement = sequence[sequence.length - 2];
    const nextNumber = secondToLastElement + lastElement;
    sequence.push(nextNumber);


    return sequence;
}