export interface GraphNode {
    value: string;
    neighbors: GraphNode[];
}

export function createGraph15(): GraphNode {
    const a: GraphNode = { value: "a", neighbors: [] };
    const b: GraphNode = { value: "b", neighbors: [] };
    const c: GraphNode = { value: "c", neighbors: [] };
    const d: GraphNode = { value: "d", neighbors: [] };
    const e: GraphNode = { value: "e", neighbors: [] };
    const f: GraphNode = { value: "f", neighbors: [] };
    const g: GraphNode = { value: "g", neighbors: [] };
    const h: GraphNode = { value: "h", neighbors: [] };
    const i: GraphNode = { value: "i", neighbors: [] };
    const j: GraphNode = { value: "j", neighbors: [] };
    const k: GraphNode = { value: "k", neighbors: [] };
    const l: GraphNode = { value: "l", neighbors: [] };
    const m: GraphNode = { value: "m", neighbors: [] };
    const n: GraphNode = { value: "n", neighbors: [] };
    const o: GraphNode = { value: "o", neighbors: [] };

    a.neighbors.push(b, c, d);
    b.neighbors.push(e, f);
    c.neighbors.push(g);
    d.neighbors.push(h, i);

    e.neighbors.push(j);
    f.neighbors.push(j, k);
    g.neighbors.push(l);
    h.neighbors.push(m);
    i.neighbors.push(n);

    j.neighbors.push(o);
    k.neighbors.push(g);
    l.neighbors.push(c);
    m.neighbors.push(b);
    n.neighbors.push(d);
    o.neighbors.push(a);

    return a;
}

export const graph15Root = createGraph15();

const depthFirstSearch = (graph: GraphNode, target: string) => {
    const visited = new Set<string>();
    const stack = [graph];
    while (stack.length !== 0) {
        const { value, neighbors } = stack.pop() as GraphNode;
        if (value === target) {
            return true;
        }
        visited.add(value);
        neighbors.forEach((neighbor) => {
            if (!visited.has(neighbor.value)) {
                stack.push(neighbor);
            }
        });
    }
    return false;
};

console.log(depthFirstSearch(graph15Root, "k"));
console.log(depthFirstSearch(graph15Root, "p"));
