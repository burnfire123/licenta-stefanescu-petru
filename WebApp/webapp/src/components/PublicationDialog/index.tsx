import { useDispatch, useSelector } from "react-redux";
import { PublicationDTO } from "../../models/Publication";
import { AppDispatch, RootState } from "../../store";
import publicationSlice, { createPublicationThunk, deletePublicationThunk, updatePublicationThunk } from "../../store/publication.slice";
import { PublicationAddDialog } from "./PublicationAddDialog";
import { PublicationEditDialog } from "./PublicationEditDialog";
import { PublicationInfoDialog } from "./PublicationInfoDialog";

export function PublicationDialog() {
	const dispatch = useDispatch<AppDispatch>();
	const { shownModal, current } = useSelector((state: RootState) => state.publication);

	const deletePublicationFn = id => dispatch(deletePublicationThunk(id));
	const updatePublicationFn = (data: PublicationDTO) => dispatch(updatePublicationThunk(data));
	const createPublicationFn = (data: PublicationDTO) => dispatch(createPublicationThunk(data));

	const openEditDialogFn = () => dispatch(publicationSlice.actions.setMode("edit"));
	const openInfoDialogFn = () => dispatch(publicationSlice.actions.setMode("info"));
	const closeDialogFn = () => dispatch(publicationSlice.actions.closeModal());

	const shownModalDict = {
		"info": <PublicationInfoDialog current={current} onCloseAction={closeDialogFn} deletePublicationFn={deletePublicationFn} openEditDialog={openEditDialogFn}/>,
		"edit": <PublicationEditDialog current={current} onCloseAction={closeDialogFn} goBackFn={openInfoDialogFn} updateFn={updatePublicationFn} />,
		"add": <PublicationAddDialog onCloseAction={closeDialogFn} createFn={createPublicationFn} />,
	};
	return shownModal ? shownModalDict[shownModal] : <></>;
}