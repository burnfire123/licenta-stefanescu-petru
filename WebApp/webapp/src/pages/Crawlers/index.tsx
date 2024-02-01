import { thunks } from "../../store/crawler.slice";
import { GridColDef } from '@mui/x-data-grid';
import { PublicationDialog } from "../../components/PublicationDialog";
import { createEntityPage } from "../EntityPage";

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
			return `${value.firstName} ${value.lastName} (${value.username})`
		},
		minWidth: 150
	}
];

export const CrawlersPage = createEntityPage({
	columns,
	pageName: "crawlers",
	// TODO: add crawler dialog here
	EntityDialog: PublicationDialog,
	sliceName: "crawler",
	thunks: {
		findById: findByIdThunk,
		getAll: getAllThunk
	}
});