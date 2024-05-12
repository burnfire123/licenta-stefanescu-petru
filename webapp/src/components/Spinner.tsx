import Image from "next/image";
import SpinnerIcon from "../../public/icons/spinner.svg";
import classNames from "classnames";

type SpinnerProps = {
	className?: string;
}

export default function Spinner(props: SpinnerProps) {
	return <Image
		src={SpinnerIcon}
		alt={"Spinner icon"}
		className={classNames("animate-rotateAndGrow", props.className)}
	/>
}