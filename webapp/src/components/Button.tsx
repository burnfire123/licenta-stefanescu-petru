import classNames from "classnames";
import { ButtonHTMLAttributes, PropsWithChildren } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & PropsWithChildren<{
	animateHover?: boolean;
}>;

export default function Button(props: ButtonProps) {
	const { children, className, animateHover, ...buttonProps } = props;
	return <button {...buttonProps} className={classNames("border border-black rounded-[16px] min-w-40 min-h-11 drop-shadow-md", className)}>
		<div className={classNames("flex flex-1 w-full h-full items-center justify-center", {
			"hover:animate-makeABitBigger": animateHover,
		})}>
			{children}
		</div>
	</button>
}