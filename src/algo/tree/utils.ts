export class BSTNode {
    value: number;
    left: BSTNode | null;
    right: BSTNode | null;
    constructor(value: number, left: BSTNode | null, right: BSTNode | null) {
        this.value = value;
        this.left = left;
        this.right = right;
    }
}

export const buildBalancedBSTFromSortedValues = (values: number[], start = 0, end = values.length - 1): BSTNode | null => {
    if (start > end) return null;
    const mid = Math.floor((start + end) / 2);
    return new BSTNode(values[mid], buildBalancedBSTFromSortedValues(values, start, mid - 1), buildBalancedBSTFromSortedValues(values, mid + 1, end));
};

export const root = buildBalancedBSTFromSortedValues([1, 2, 3, 4, 5, 7, 9, 10, 11, 13, 14, 15, 22, 26]) as BSTNode;
