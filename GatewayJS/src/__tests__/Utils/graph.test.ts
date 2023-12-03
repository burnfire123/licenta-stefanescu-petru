import { expect } from "chai";
import Graph from "../../utils/graph/Graph";
import { FindGraphCycle } from "../../utils/graph/GraphAlgorithms";

describe("Graph test", () => {
	it("Should not have any adjacents at first", () => {
		const graph = new Graph<string>();
		expect(() => graph.getAdjacents("n1")).to.throw();
	});
	it("Should add a new edge", () => {
		const graph = new Graph<string>();
		graph.addEdge("a", "b");
		const adjacentsOfA = graph.getAdjacents("a");
		expect(adjacentsOfA.size).to.eq(1);
		expect(adjacentsOfA.get("b")).to.eq(1);
		const adjacentsOfB = graph.getAdjacents("b");
		expect(adjacentsOfB.size).to.eq(1);
		expect(adjacentsOfB.get("a")).to.eq(1);
		expect(graph.nodes).to.deep.equal(["a", "b"]);
	});
});

describe("Find graph cycle", () => {
	it("Should not find a cycle on an empty graph", () => {
		const graph = new Graph<string>();
		expect(() => new FindGraphCycle(graph).execute("1")).to.throw();
	});
	describe("Should not find cycles on these examples", () => {
		const graph = new Graph<string>();
		const algorithm = new FindGraphCycle(graph);
		it("Example 1", () => {
			graph.addEdge("a", "b");
			graph.addEdge("a", "c");
			expect(algorithm.execute("a")).to.not.be.true;
		});
		it("Example 2", () => {
			graph.addEdge("b", "d");
			expect(algorithm.execute("a")).to.not.be.true;
		});
		it("Example 3", () => {
			graph.addEdge("e", "d");
			graph.addEdge("d", "f");
			expect(algorithm.execute("a")).to.not.be.true;
		});
	});
	describe("Should find cycles on these examples", () => {
		const graph = new Graph<string>();
		const algorithm = new FindGraphCycle(graph);
		beforeEach(() => {
			graph.clear();
		});
		it("Example 1", () => {
			graph.addEdge("a", "b");
			graph.addEdge("b", "c");
			graph.addEdge("c", "a");
			expect(algorithm.execute("a")).to.be.true;
		});
		it("Example 2", () => {
			graph.addEdge("a", "b");
			graph.addEdge("b", "c");
			graph.addEdge("c", "d");
			graph.addEdge("e", "d");
			graph.addEdge("d", "a");
			expect(algorithm.execute("a")).to.be.true;
		});
	});
});