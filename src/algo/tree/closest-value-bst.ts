import { BSTNode, root } from "./utils";

const findClosestValue = (tree: BSTNode, target: number) => {
    let currentNode: BSTNode | null = tree;
    let closest = Infinity;
    while (true) {
        if (!currentNode) return closest;
        const difference = Math.abs(currentNode.value - target);
        if (difference === 0) return currentNode.value;
        if (difference < Math.abs(closest - target)) {
            closest = currentNode.value;
        }

        if (currentNode.value > target) {
            currentNode = currentNode.left;
        } else {
            currentNode = currentNode.right;
        }
    }
};

console.log(findClosestValue(root, 16));
