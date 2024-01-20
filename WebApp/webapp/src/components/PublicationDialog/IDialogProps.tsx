import { Publication } from "../../models/Publication";

export type DialogMode = "info" | "add" | "edit";

export interface IDialogProps {
	current?: Publication;
	onCloseAction(): void;
	mode: DialogMode;
}