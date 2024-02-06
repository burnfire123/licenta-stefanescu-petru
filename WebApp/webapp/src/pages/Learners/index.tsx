import { createEntityPage } from "../EntityPage";
import { GridColDef } from '@mui/x-data-grid';
import { thunks } from "../../store/learner.slice";
import { CrawlerDialog } from "../../components/CrawlerDialog";

const { findById: findByIdThunk, getAll: getAllThunk } = thunks;

const columns: GridColDef[] = [

];

export const LearnersPage = createEntityPage({
	columns: columns,
	pageName: "learners",
	EntityDialog: CrawlerDialog,
	sliceName: "learner",
	thunks: {
		findById: findByIdThunk!,
		getAll: getAllThunk!
	}
});