import { AppBar, Box, IconButton, List, ListItem, ListItemButton, ListItemText, SvgIconTypeMap, SwipeableDrawer, Toolbar } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "../store";
import menuSlice from "../store/menu.slice";
import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import GroupIcon from '@mui/icons-material/Group';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PsychologyIcon from '@mui/icons-material/Psychology';
import NewspaperIcon from '@mui/icons-material/Newspaper';
import ArticleIcon from '@mui/icons-material/Article';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { OverridableComponent } from "@mui/types";

export interface IProps {
	children: any;
}

interface DrawerListItem {
	name: string,
	icon: OverridableComponent<SvgIconTypeMap<unknown, "svg">>
}

function DrawerList() {
	const items: DrawerListItem[] = [
		{
			name: "Home",
			icon: HomeIcon
		},
		{
			name: "Users",
			icon: GroupIcon
		},
		{
			name: "Crawlers",
			icon: VisibilityIcon
		},
		{
			name: "Learners",
			icon: PsychologyIcon
		},
		{
			name: "Publications",
			icon: NewspaperIcon
		},
		{
			name: "Articles",
			icon: ArticleIcon
		},
		{
			name: "Content filters",
			icon: FilterAltIcon
		}
	];
	return <List>
		{items.map(item => (<ListItem key={item.name}>
			<ListItemButton>
				{<item.icon />}
				<ListItemText sx={{ paddingLeft: "10px" }} primary={item.name}/>
			</ListItemButton>
		</ListItem>)) }
	</List>;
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
				<IconButton onClick={ openMenuFn } color="inherit">
					<MenuIcon/>
				</IconButton>
			</Toolbar>
		</AppBar>
		<SwipeableDrawer anchor="left" open={open} onOpen={openMenuFn} onClose={closeMenuFn}>
			<DrawerList/>
		</SwipeableDrawer>
		<main style={{ marginTop: "5vh"}}>
			{children}
		</main>
	</Box>;
}