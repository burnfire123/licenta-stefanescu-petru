import { useDispatch, useSelector } from "react-redux";
import { PublicationDTO } from "../../models/Publication";
import { AppDispatch, RootState } from "../../store";
import publicationSlice, { deletePublicationThunk, updatePublicationThunk } from "../../store/publication.slice";
import { PublicationAddDialog } from "./PublicationAddDialog";
import { PublicationEditDialog } from "./PublicationEditDialog";
import { PublicationInfoDialog } from "./PublicationInfoDialog";

export function PublicationDialog() {
	// TODO: Refactor this such that the dialog has 3 modes: info, add, edit
	// TODO: Create a component for info, and a component for add and edit.
	// TODO: The add and edit component should have the form for data
	// TODO: The edit component has prefilled data, while add component has no prefilled data
	// TODO: While add and edit use the same base component, separate them into two components to pass different things such as Redux
	const dispatch = useDispatch<AppDispatch>();
	const { shownModal, current } = useSelector((state: RootState) => state.publication);

	const deletePublicationFn = id => dispatch(deletePublicationThunk(id));
	const updatePublicationFn = (data: PublicationDTO) => dispatch(updatePublicationThunk(data));

	const openEditDialogFn = () => dispatch(publicationSlice.actions.setMode("edit"));
	const openInfoDialogFn = () => dispatch(publicationSlice.actions.setMode("info"));
	const closeDialogFn = () => dispatch(publicationSlice.actions.closeModal());

	const shownModalDict = {
		"info": <PublicationInfoDialog current={current} onCloseAction={closeDialogFn} deletePublicationFn={deletePublicationFn} openEditDialog={openEditDialogFn}/>,
		"edit": <PublicationEditDialog current={current} onCloseAction={closeDialogFn} goBackFn={openInfoDialogFn} updateFn={updatePublicationFn} />,
		"add": <PublicationAddDialog onCloseAction={closeDialogFn} createFn={function (data: PublicationDTO): void {
			throw new Error("Function not implemented.");
		} } />,
	};
	return shownModal ? shownModalDict[shownModal] : <></>;
}