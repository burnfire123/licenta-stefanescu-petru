import { GridColDef } from "@mui/x-data-grid";
import { CrawlerDialog } from "../../components/CrawlerDialog";
import { ROUTE_NAMES } from "../../constants";
import { Article, ArticleDTO } from "../../models/Article";
import { thunks } from "../../store/article.slice";
import { createEntityPage } from "../EntityPage";

const { getAll: getAllThunk, findById: findByIdThunk } = thunks;
const columns: GridColDef[] = [
	{
		field: "name",
		headerName: "Title",
		minWidth: 350
	},
	{
		field: "description",
		headerName: "Description",
		minWidth: 200,
	},
	{
		field: "content",
		headerName: "Sentences",
		valueGetter(params) {
			return params.value.length;
		},
		minWidth: 100,
	},
	{
		field: "url",
		headerName: "Article link",
		renderCell(params) {
			return <a href={params.value} target="_blank">
				{params.value}
			</a>
		},
		minWidth: 200
	},
	{
		field: "publication",
		headerName: "Publication",
		renderCell(params) {
			return params.value && <a href={`${ROUTE_NAMES.publications}/${params.value._id}`} target="_blank">
				{params.value.name}
			</a>
		},
		minWidth: 200
	}
];

export const ArticlesPage = createEntityPage<Article, ArticleDTO>({
	columns,
	pageName: "articles",
	EntityDialog: CrawlerDialog,
	sliceName: "article",
	thunks: {
		findById: findByIdThunk!,
		getAll: getAllThunk!
	}
});