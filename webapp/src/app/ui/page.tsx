import Button from "@/components/Button";
import Spinner from "@/components/Spinner";
import Image from "next/image";
import CreateIcon from "../../../public/icons/create.svg";
import UpdateIcon from "../../../public/icons/update.svg";
import DeleteIcon from "../../../public/icons/trash.svg";
import SearchIcon from "../../../public/icons/magnifier.svg";

export default function UiPage() {
	return <div className="p-2">
		<div className="grid grid-cols-2">
			<div className="border border-black flex flex-col items-center">
				<h1 className="text-heading">Typography</h1>
				<p className="text-heading">This is a heading</p>
				<p className="text-subheading">This is a subheading</p>
				<p className="text-section">This is a section</p>
				<p className="text-content">This is a content</p>
			</div>
			<div className="border border-black p-2 flex flex-row flex-wrap items-center gap-4">
				<Spinner />
				<Button animateHover={true} className="bg-button hover:bg-button-hover">
					<p className="text-content">Button label</p>
				</Button>
				<Button animateHover={true} className="bg-button hover:bg-button-hover">
					<p className="text-content">Yes</p>
				</Button>
				<Button className="bg-[#F9D3D3] hover:bg-[#DD9696]" animateHover={true}>
					<p className="text-content">No</p>
				</Button>
				<Button className="bg-button hover:bg-button-hover">
					<div className="flex flex-row items-center h-full justify-center gap-1">
						<Image src={CreateIcon} alt={"Create icon"} className="w-8 h-8" />
						<p className="text-content w-full">Create</p>
					</div>
				</Button>
				<Button className="bg-button hover:bg-button-hover">
					<div className="flex flex-row items-center h-full justify-center gap-1">
						<Image src={UpdateIcon} alt={"Update icon"} className="w-8 h-8" />
						<p className="text-content w-full">Update</p>
					</div>
				</Button>
				<Button className="bg-button hover:bg-button-hover">
					<div className="flex flex-row items-center h-full justify-center gap-1">
						<Image src={DeleteIcon} alt={"Delete icon"} className="w-8 h-8" />
						<p className="text-content w-full">Delete</p>
					</div>
				</Button>
				<Button className="bg-button hover:bg-button-hover">
					<div className="flex flex-row items-center h-full justify-center gap-1">
						<Image src={SearchIcon} alt={"Search icon"} className="w-8 h-8" />
						<p className="text-content w-full">Search</p>
					</div>
				</Button>
				<Button className="bg-button hover:bg-button-hover">
					<Spinner className="w-8"/>
				</Button>
			</div>
		</div>
	</div>;
}