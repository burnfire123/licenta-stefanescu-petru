import { createEntityPage } from "../EntityPage";
import { GridColDef } from '@mui/x-data-grid';
import { thunks } from "../../store/learner.slice";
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
		field: "active",
		headerName: "Active",
		renderCell(params) {
			return params.value ? <>✅</> : <>❌</>;
		},
		minWidth: 100
	},
	{
		field: "status",
		headerName: "Status",
		minWidth: 100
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

export const LearnersPage = createEntityPage({
	columns,
	pageName: "learners",
	EntityDialog: CrawlerDialog,
	sliceName: "learner",
	thunks: {
		findById: findByIdThunk!,
		getAll: getAllThunk!
	}
});