import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { findPublicationByIdThunk, getAllPublicationsThunk } from "../../store/publication.slice";
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { useEffect } from "react";
import { useHistory } from "react-router-dom";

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

export function PublicationsPage() {
	const dispatch = useDispatch<AppDispatch>();
	const { all } = useSelector((state: RootState) => state.publication);
	const history = useHistory();
	const publications = all.map(elem => ({
		...elem,
		id: elem._id
	}));
	function handleRowClick(params: { id: any }) {
		dispatch(findPublicationByIdThunk(params.id));
		history.push(`/publications/${params.id}`);
	}
	useEffect(() => {
		dispatch(getAllPublicationsThunk(null));
	}, [dispatch]);
	return <>
		<DataGrid columns={columns} rows={publications} onCellClick={handleRowClick}></DataGrid>
	</>;
}