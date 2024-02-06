import { thunks } from "../../store/publication.slice";
import { GridColDef } from '@mui/x-data-grid';
import { PublicationDialog } from "../../components/PublicationDialog";
import { createEntityPage } from "../EntityPage";

const { findById: findByIdThunk, getAll: getAllThunk } = thunks;

const columns: GridColDef[] = [
	{
		field: "name",
		headerName: "Name",
		minWidth: 250
	},
	{
		field: "url",
		headerName: "URL",
		renderCell(params) {
			return <a href={params.value} target="_blank">
				{params.value}
			</a>
		},
		minWidth: 250
	},
	{
		field: "description",
		headerName: "Description",
		minWidth: 300
	}
];

export const PublicationsPage = createEntityPage({
	columns,
	pageName: "publications",
	EntityDialog: PublicationDialog,
	sliceName: "publication",
	thunks: {
		findById: findByIdThunk!,
		getAll: getAllThunk!
	}
});