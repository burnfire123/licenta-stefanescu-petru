import { AppBar, Box, IconButton, SwipeableDrawer, Toolbar } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "../store";
import menuSlice from "../store/menu.slice";
import MenuIcon from '@mui/icons-material/Menu';

export interface IProps {
	children: any;
}

export function LayoutComponent(props: IProps) {
	const { children } = props;
	const dispatch = useDispatch<AppDispatch>();
	const { open } = useSelector((state: any) => state.menu);
	const openMenuFn = () => dispatch(menuSlice.actions.openMenu());
	const closeMenuFn = () => dispatch(menuSlice.actions.closeMenu());
	return <Box>
		<AppBar position="fixed">
			<Toolbar>
				<IconButton color="inherit">
					<MenuIcon onClick={ openMenuFn } />
				</IconButton>
			</Toolbar>
		</AppBar>
		<SwipeableDrawer anchor="left" open={open} onOpen={openMenuFn} onClose={closeMenuFn}>
		</SwipeableDrawer>
		{children}
	</Box>;
}