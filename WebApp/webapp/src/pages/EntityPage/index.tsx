import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useParams } from 'react-router-dom';
import { AppDispatch, RootState } from '../../store';
import menuSlice from '../../store/menu.slice';
import { TBaseState, ThunksObject } from '../../store/slicefactory';

export function createEntityPage<TEntity, TEntityDTO>(args: {
	columns: GridColDef[];
	pageName: string;
	EntityDialog: any;
	sliceName: keyof RootState,
	thunks: Required<Pick<ThunksObject<TEntity, TEntityDTO>, "getAll" | "findById">>
}) {
	const { pageName, thunks: { findById: findByIdThunk, getAll: getAllThunk }, columns, sliceName, EntityDialog } = args;
	return function () {	
		const dispatch = useDispatch<AppDispatch>();
		const { all } = useSelector((state: RootState) => state[sliceName]) as TBaseState<TEntity>;
		const history = useHistory();
		const { id: idFromRoute } = useParams < { id: string } >();
		const items = all.map(elem => ({
			...elem,
			id: elem._id
		}));
		function handleRowClick(params: { id: any }) {
			dispatch(findByIdThunk(params.id));
			history.push(`/${pageName}/${params.id}`);
		}
		useEffect(() => {
			dispatch(menuSlice.actions.setPageName(pageName));
			dispatch(getAllThunk());
			if (idFromRoute) {
				dispatch(findByIdThunk(idFromRoute));
			}
		}, [dispatch, idFromRoute]);
		return <>
			<DataGrid columns={columns} rows={items} onCellClick={handleRowClick}></DataGrid>
			<EntityDialog />
		</>;
	}
}