import { useDispatch, useSelector } from "react-redux";
import { PublicationDTO } from "../../models/Publication";
import { WithId } from "../../models/WithId";
import { AppDispatch, RootState } from "../../store";
import publicationSlice, { thunks as publicationThunks } from "../../store/publication.slice";
import { thunks as crawlerThunks } from "../../store/crawler.slice";
import { PublicationAddDialog } from "./PublicationAddDialog";
import { PublicationEditDialog } from "./PublicationEditDialog";
import { PublicationInfoDialog } from "./PublicationInfoDialog";
import { useEffect } from "react";

const { create: createThunk, update: updateThunk, delete: deleteThunk } = publicationThunks;
const { getAll: getAllCrawlersThunk } = crawlerThunks;

export function PublicationDialog() {
	const dispatch = useDispatch<AppDispatch>();
	const { shownModal, current } = useSelector((state: RootState) => state.publication);
	const { all: crawlers } = useSelector((state: RootState) => state.crawler);

	const deletePublicationFn = (id: string) => dispatch(deleteThunk!(id));
	const updatePublicationFn = (data: WithId<PublicationDTO>) => dispatch(updateThunk!(data));
	const createPublicationFn = (data: PublicationDTO) => dispatch(createThunk!(data));

	const openEditDialogFn = () => dispatch(publicationSlice.actions.setMode("edit"));
	const openInfoDialogFn = () => dispatch(publicationSlice.actions.setMode("info"));
	const closeDialogFn = () => dispatch(publicationSlice.actions.closeModal({}));

	const shownModalDict = {
		"info": <PublicationInfoDialog current={current} onCloseAction={closeDialogFn} deleteFn={deletePublicationFn} openEditDialog={openEditDialogFn}/>,
		"edit": <PublicationEditDialog relatedEntities={{ crawler: crawlers }} current={current} onCloseAction={closeDialogFn} goBackFn={openInfoDialogFn} action={updatePublicationFn} />,
		"add": <PublicationAddDialog relatedEntities={{ crawler: crawlers }} onCloseAction={closeDialogFn} action={createPublicationFn} />,
	};

	useEffect(() => {
		dispatch(getAllCrawlersThunk!());
	}, [dispatch]);

	return shownModal ? shownModalDict[shownModal] : <></>;
}