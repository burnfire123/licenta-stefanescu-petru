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
			<div className="border border-black p-2">
				<Spinner />
			</div>
		</div>
	</div>;
}