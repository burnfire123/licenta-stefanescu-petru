import Button from "@/components/Button";
import Spinner from "@/components/Spinner";

export default function UiPage() {
	return <div className="p-2">
		<div className="grid grid-cols-3">
			<div className="border border-black flex flex-col items-center">
				<h1 className="text-heading">Typography</h1>
				<p className="text-heading">This is a heading</p>
				<p className="text-subheading">This is a subheading</p>
				<p className="text-section">This is a section</p>
				<p className="text-content">This is a content</p>
			</div>
			<div className="border border-black p-2 flex flex-row flex-wrap items-start gap-4">
				<Spinner />
				<Button>
					<p className="text-content">Button label</p>
				</Button>
				<Button className="bg-green-300 hover:bg-green-400">
					<p className="text-content">Yes</p>
				</Button>
				<Button className="bg-red-300 hover:bg-red-400">
					<p className="text-content">No</p>
				</Button>
			</div>
		</div>
	</div>;
}