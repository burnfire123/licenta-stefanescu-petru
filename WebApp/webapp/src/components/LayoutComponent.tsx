import { AppBar, Box, IconButton, List, ListItem, ListItemButton, ListItemText, SvgIconTypeMap, SwipeableDrawer, Toolbar, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store";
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
import { useHistory } from "react-router-dom";

export interface IProps {
	children: any;
}

interface DrawerListItem {
	name: string,
	icon: OverridableComponent<SvgIconTypeMap<unknown, "svg">>,
	pageUrl: string
}

function DrawerList() {
	const history = useHistory();
	const items: DrawerListItem[] = [
		{
			name: "Home",
			icon: HomeIcon,
			pageUrl: "/"
		},
		{
			name: "Users",
			icon: GroupIcon,
			pageUrl: "/users"
		},
		{
			name: "Crawlers",
			icon: VisibilityIcon,
			pageUrl: "/crawlers"
		},
		{
			name: "Learners",
			icon: PsychologyIcon,
			pageUrl: "/learners"
		},
		{
			name: "Publications",
			icon: NewspaperIcon,
			pageUrl: "/publications"
		},
		{
			name: "Articles",
			icon: ArticleIcon,
			pageUrl: "/articles"
		},
		{
			name: "Content filters",
			icon: FilterAltIcon,
			pageUrl: "/contentFilters"
		}
	];
	return <List>
		{items.map(item => (<ListItem key={item.name}>
			<ListItemButton onClick={() => history.push(item.pageUrl)}>
				{<item.icon />}
				<ListItemText sx={{ paddingLeft: "10px" }} primary={item.name}/>
			</ListItemButton>
		</ListItem>)) }
	</List>;
}

export function LayoutComponent(props: IProps) {
	const { children } = props;
	const dispatch = useDispatch<AppDispatch>();
	const { open, pageName } = useSelector((state: RootState) => state.menu);
	const openMenuFn = () => dispatch(menuSlice.actions.openMenu());
	const closeMenuFn = () => dispatch(menuSlice.actions.closeMenu());
	return <Box>
		<AppBar position="fixed">
			<Toolbar>
				<IconButton onClick={ openMenuFn } color="inherit">
					<MenuIcon/>
				</IconButton>
				<Typography>
					{pageName}
				</Typography>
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