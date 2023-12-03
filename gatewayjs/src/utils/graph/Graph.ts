export interface IGraph<TNode> {
  addEdge(first: TNode, second: TNode, weight: number);
  getAdjacents(node: TNode): Map<TNode, number>;
  getWeight(first: TNode, second: TNode): number;
  get nodes(): TNode[];
  clear(): void;
}

export default class Graph<TNode> implements IGraph<TNode> {
  get nodes(): TNode[] {
    const nodes = new Set<TNode>();
    for (const node of this.forwardStructure.keys()) {
      nodes.add(node);
    }
    for (const node of this.backwardStructure.keys()) {
      nodes.add(node);
    }
    return Array.from(nodes.keys());
  }
  clear(): void {
    this.forwardStructure.clear();
    this.backwardStructure.clear();
  }
  getWeight(first: TNode, second: TNode): number {
    return this.getAdjacents(first).get(second);
  }
  getAdjacents(node: TNode): Map<TNode, number> {
    const result = new Map();
    const forwardAdjacents = this.forwardStructure.get(node);
    if (forwardAdjacents) {
      for (const [adj, weight] of forwardAdjacents.entries()) {
        result.set(adj, weight);
      }
    }
    const backwardAdjacents = this.backwardStructure.get(node);
    if (backwardAdjacents) {
      for (const [adj, weight] of backwardAdjacents) {
        result.set(adj, weight);
      }
    }
    if (result.size === 0) {
      throw new Error(`Node ${node} not found`);
    }
    return result;
  }
  private addEdgeToStructure(
    structure: Map<TNode, Map<TNode, number>>,
    first: TNode,
    second: TNode,
    weight: number,
  ) {
    if (!structure.has(first)) {
      structure.set(first, new Map());
    }
    structure.get(first).set(second, weight);
  }
  addEdge(first: TNode, second: TNode, weight: number = 1) {
    this.addEdgeToStructure(this.forwardStructure, first, second, weight);
    this.addEdgeToStructure(this.backwardStructure, second, first, weight);
  }
  private forwardStructure: Map<TNode, Map<TNode, number>> = new Map();
  private backwardStructure: Map<TNode, Map<TNode, number>> = new Map();
}
