export interface IProps {
	children: any;
}

export function LayoutComponent(props: IProps) {
	const { children } = props;
	return <>Menu
		{children}</>;
}