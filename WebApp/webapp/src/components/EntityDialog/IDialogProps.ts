export type DialogMode = "info" | "add" | "edit";

export interface IDialogProps<TEntity> {
	current?: TEntity;
	onCloseAction?(): void;
	title?: string;
	entityName: string;
}