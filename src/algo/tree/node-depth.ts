import { BSTNode, root } from "./utils";

function nodeDepth(node: BSTNode | null, depth = 0): number {
    if (node === null) return 0;
    if (node.left === null && node.right === null) {
        return depth;
    }
    return depth + nodeDepth(node.left, depth + 1) + nodeDepth(node.right, depth + 1);
}

console.log(nodeDepth(root));

interface NodeStackItem {
    node: BSTNode;
    depth: number;
}

function nodeDepthIter(node: BSTNode): number {
    let sum = 0;
    const stack = [{ node, depth: 0 }];
    while (stack.length !== 0) {
        const { node: currentNode, depth } = stack.pop() as NodeStackItem;
        sum += depth;
        if (currentNode.left) {
            stack.push({ node: currentNode.left, depth: depth + 1 });
        }
        if (currentNode.right) {
            stack.push({ node: currentNode.right, depth: depth + 1 });
        }
    }
    return sum;
}

console.log(nodeDepthIter(root));
