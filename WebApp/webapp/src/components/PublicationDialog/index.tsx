import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { deletePublicationThunk } from "../../store/publication.slice";
import { IDialogProps } from "./IDialogProps";
import { PublicationInfoDialog } from "./PublicationInfoDialog";

export function PublicationDialog(props: IDialogProps) {
	// TODO: Refactor this such that the dialog has 3 modes: info, add, edit
	// TODO: Create a component for info, and a component for add and edit.
	// TODO: The add and edit component should have the form for data
	// TODO: The edit component has prefilled data, while add component has no prefilled data
	// TODO: While add and edit use the same base component, separate them into two components to pass different things such as Redux
	const { current, onCloseAction } = props;
	const dispatch = useDispatch<AppDispatch>();
	const { shownModal } = useSelector((state: RootState) => state.publication);
	const deletePublicationFn = id => dispatch(deletePublicationThunk(id));
	const shownModalDict = {
		"info": <PublicationInfoDialog current={current} onCloseAction={onCloseAction} deletePublicationFn={deletePublicationFn} />,
		"add": <></>,
		"edit": <></>
	};
	return shownModalDict[shownModal];
}