import { BSTNode, root } from "./utils";

const branchSums = (node: BSTNode | null, sum = 0): number[] => {
    if (node === null) return [];
    if (node.left === null && node.right === null) return [sum + node.value];
    return [...branchSums(node.left, sum + node.value), ...branchSums(node.right, sum + node.value)];
};

console.log(branchSums(root));
