import { Publication } from "../../models/Publication";

export interface IDialogProps {
	current?: Publication;
	onCloseAction(): void;
}