import { AppBar, Box, Button, IconButton, List, ListItem, ListItemButton, ListItemText, SvgIconTypeMap, SwipeableDrawer, Toolbar, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState, store } from "../store";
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
import AddIcon from '@mui/icons-material/Add';
import { ReactElement } from "react";
import publicationSlice from "../store/publication.slice";
import crawlerSlice from "../store/crawler.slice";
import learnerSlice from "../store/learner.slice";

export interface IProps {
	children: any;
}

interface DrawerListItem {
	title: string,
	icon: OverridableComponent<SvgIconTypeMap<unknown, "svg">>,
	pageUrl: string,
	actionButtons?: Array<ReactElement>
}

const menus: Map<string, DrawerListItem> = new Map([
	[
		"home",
		{
			title: "Home",
			icon: HomeIcon,
			pageUrl: "/"
		},
	],
	[
		"users",
		{
			title: "Users",
			icon: GroupIcon,
			pageUrl: "/users"
		},
	],
	[
		"crawlers",
		{
			title: "Crawlers",
			icon: VisibilityIcon,
			pageUrl: "/crawlers",
			actionButtons: [
				<Button key={"crawlerAdd"} color="inherit" startIcon={<AddIcon />} onClick={() => {
					store.dispatch(crawlerSlice.actions.setMode("add"));
				}}>
					Add
				</Button>
			]
		},
	],
	[
		"learners",
		{
			title: "Learners",
			icon: PsychologyIcon,
			pageUrl: "/learners",
			actionButtons: [
				<Button key={"learnerAdd"} color="inherit" startIcon={<AddIcon />} onClick={() => {
					store.dispatch(learnerSlice.actions.setMode("add"));
				}}>
					Add
				</Button>
			]
		},
	],
	[
		"publications",
		{
			title: "Publications",
			icon: NewspaperIcon,
			pageUrl: "/publications",
			actionButtons: [
				<Button key={"publicationAdd"} color="inherit" startIcon={<AddIcon />} onClick={() => {
					store.dispatch(publicationSlice.actions.setMode("add"));
				}}>
					Add
				</Button>
			]
		},
	],
	[
		"articles",
		{
			title: "Articles",
			icon: ArticleIcon,
			pageUrl: "/articles"
		},
	],
	[
		"contentFilters",
		{
			title: "Content filters",
			icon: FilterAltIcon,
			pageUrl: "/contentFilters"
		}
	],
]);

function DrawerList() {
	const history = useHistory();
	return <List>
		{Array.from(menus.values()).map(item => (<ListItem key={item.title}>
			<ListItemButton onClick={() => history.push(item.pageUrl)}>
				{<item.icon />}
				<ListItemText sx={{ paddingLeft: "10px" }} primary={item.title}/>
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
				<Box sx={{display: "flex", alignItems: "center", gap: "10px"}}>
					<IconButton onClick={ openMenuFn } color="inherit">
						<MenuIcon/>
					</IconButton>
					<Typography>
						{menus.get(pageName)?.title}
					</Typography>
					{menus.get(pageName)?.actionButtons}
				</Box>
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