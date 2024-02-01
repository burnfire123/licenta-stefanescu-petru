import { useDispatch, useSelector } from "react-redux";
import { WithId } from "../../models/WithId";
import { AppDispatch, RootState } from "../../store";
import crawlerSlice, { thunks as crawlerThunks } from "../../store/crawler.slice";
import { CrawlerAddDialog } from "./CrawlerAddDialog";
import { CrawlerEditDialog } from "./CrawlerEditDialog";
import { CrawlerInfoDialog } from "./CrawlerInfoDialog";
import { CrawlerDTO } from "../../models/Crawler";

const { create: createThunk, update: updateThunk, delete: deleteThunk } = crawlerThunks;

export function CrawlerDialog() {
	const dispatch = useDispatch<AppDispatch>();
	const { shownModal, current } = useSelector((state: RootState) => state.crawler);

	const deleteCrawlerFn = (id: string) => dispatch(deleteThunk!(id));
	const updateCrawlerFn = (data: WithId<CrawlerDTO>) => dispatch(updateThunk!(data));
	const createCrawlerFn = (data: CrawlerDTO) => dispatch(createThunk!(data));

	const openEditDialogFn = () => dispatch(crawlerSlice.actions.setMode("edit"));
	const openInfoDialogFn = () => dispatch(crawlerSlice.actions.setMode("info"));
	const closeDialogFn = () => dispatch(crawlerSlice.actions.closeModal({}));

	const shownModalDict = {
		"info": <CrawlerInfoDialog current={current} onCloseAction={closeDialogFn} deleteFn={deleteCrawlerFn} openEditDialog={openEditDialogFn}/>,
		"edit": <CrawlerEditDialog current={current} onCloseAction={closeDialogFn} goBackFn={openInfoDialogFn} action={updateCrawlerFn} />,
		"add": <CrawlerAddDialog onCloseAction={closeDialogFn} action={createCrawlerFn} />,
	};

	return shownModal ? shownModalDict[shownModal] : <></>;
}