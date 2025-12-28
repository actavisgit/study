const array1 = [5, 1, 22, 25, 6, -1, 8, 10];
const array2 = [1, 6, -1, 10];

const validateSequence = (sequence, subsequence) => {
    let indexSequence = 0;
    let indexSubsequence = 0;
    while (indexSubsequence < subsequence.length) {
        if (indexSequence >= sequence.length) {
            return false;
        }
        const seqNumber = sequence[indexSequence];
        const subSeqNumber = subsequence[indexSubsequence];
        if (seqNumber === subSeqNumber) {
            indexSequence++;
            indexSubsequence++;
        } else {
            indexSequence++;
        }
    }
    return true;
};

console.log(validateSequence(array1, array2));
