import { useDispatch } from "react-redux";
import { AppDispatch } from "../../store";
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
	const deletePublicationFn = id => dispatch(deletePublicationThunk(id));
	return <PublicationInfoDialog current={current} onCloseAction={onCloseAction} deletePublicationFn={deletePublicationFn} />
}