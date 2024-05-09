import classNames from "classnames";
import { ButtonHTMLAttributes, PropsWithChildren } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & PropsWithChildren<{

}>;

export default function Button(props: ButtonProps) {
	const { children, className, ...buttonProps } = props;
	return <button {...buttonProps} className={classNames("border border-black rounded-[32px] min-w-28 bg-gray-100 drop-shadow-md hover:bg-gray-200", className)}>
		<div className="flex flex-1 w-full h-full p-[18px] items-center justify-center hover:animate-makeABitBigger">
			{children}
		</div>
	</button>
}