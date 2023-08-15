import { IGraph } from "./Graph";

export class FindGraphCycle<TNode> {
  constructor(private graph: IGraph<TNode>) {}
  execute(start: TNode) {
    const stack = [start];
    const visited = new Set<TNode>();
    const parents = new Map<TNode, TNode>();
    parents.set(start, null);
    while (stack.length !== 0) {
      const current = stack.pop();
      const neighbors = this.graph.getAdjacents(current);
      visited.add(current);
      for (const [neighbor] of neighbors) {
        if (!visited.has(neighbor)) {
          const foundParent = parents.get(neighbor);
          if (foundParent && foundParent !== current) {
            let traverseParent = neighbor;
            while (traverseParent) {
              if (traverseParent === foundParent) {
                return true;
              }
              traverseParent = parents.get(traverseParent);
            }
          }
          parents.set(neighbor, current);
          stack.push(neighbor);
        }
      }
    }
    return false;
  }
}
