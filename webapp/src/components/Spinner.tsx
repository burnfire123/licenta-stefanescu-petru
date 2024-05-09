import Image from "next/image";
import SpinnerIcon from "../../public/icons/spinner.svg";

export default function Spinner() {
	return <Image
		src={SpinnerIcon}
		alt={"Spinner icon"}
		className="animate-rotateAndGrow"
	/>
}