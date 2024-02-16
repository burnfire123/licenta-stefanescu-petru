import { GridColDef } from "@mui/x-data-grid";
import { Article, ArticleDTO } from "../../models/Article";
import { thunks } from "../../store/article.slice";
import { createEntityPage } from "../EntityPage";

const { getAll: getAllThunk, findById: findByIdThunk } = thunks;
const columns: GridColDef[] = [];

export const ArticlesPage = createEntityPage<Article, ArticleDTO>({
	columns,
	pageName: "articles",
	EntityDialog: undefined,
	sliceName: "article",
	thunks: {
		findById: findByIdThunk!,
		getAll: getAllThunk!
	}
});