import { thunks } from "../../store/crawler.slice";
import { GridColDef } from '@mui/x-data-grid';
import { createEntityPage } from "../EntityPage";
import { CrawlerDialog } from "../../components/CrawlerDialog";
import { getUserFullname } from "../../models/User";

const { findById: findByIdThunk, getAll: getAllThunk } = thunks;

const columns: GridColDef[] = [
	{
		field: "id",
		headerName: "ID",
		minWidth: 250
	},
	{
		field: "type",
		headerName: "Type",
		minWidth: 100
	},
	{
		field: "active",
		headerName: "Active",
		renderCell(params) {
			return params.value ? <>✅</> : <>❌</>;
		},
		minWidth: 100
	},
	{
		field: "publicationCrawlers",
		headerName: "Publications found",
		valueGetter(params) {
			return params.value.length;
		},
		minWidth: 150
	},
	{
		field: "user",
		headerName: "Created by",
		valueGetter({ value }) {
			return getUserFullname(value)
		},
		minWidth: 150
	}
];

export const CrawlersPage = createEntityPage({
	columns,
	pageName: "crawlers",
	EntityDialog: CrawlerDialog,
	sliceName: "crawler",
	thunks: {
		findById: findByIdThunk!,
		getAll: getAllThunk!
	}
});