import { IDialogProps } from "./IDialogProps";

export interface IFormDialogProps<TEntity, TEntityDTO> extends IDialogProps<TEntity> {
	goBackFn?(): void;
	action(data: TEntityDTO): void;
	relatedEntities?: {
		[key: string]: Array<any>
	}
}