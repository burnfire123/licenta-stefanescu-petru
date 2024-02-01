import { Slice } from "@reduxjs/toolkit";
import _ from "lodash";
import { useDispatch, useSelector } from "react-redux";
import { Id, WithId } from "../../models/WithId";
import { AppDispatch, RootState } from "../../store";
import { TBaseState, ThunksObject } from "../../store/slicefactory";
import { Field as FormDialogField, FormDialog } from "./FormDialog";
import { DialogMode } from "./IDialogProps";
import { IFormDialogProps } from "./IFormDialogProps";
import { Field as InfoDialogField, InfoDialog } from "./InfoDialog";

export function createEntityDialogs<TEntity extends Id<string>, TEntityDTO extends object, TThunks extends ThunksObject>(args: {
	sliceName: keyof RootState,
	thunks: TThunks,
	slice: Slice<TBaseState<TEntity>>,
	entityName: string,
	title?: Partial<{
		info: string,
		edit: string,
		add: string
	}>,
	relatedEntities: { [entityName: string]: Array<unknown> }
	infoDialogFields: (current?: TEntity) => InfoDialogField[],
	formDialogFields: (current?: TEntity) => { [fieldName: string]: FormDialogField }
}): any {
	const { sliceName, slice, title, entityName, relatedEntities, infoDialogFields, formDialogFields, thunks: {
		delete: deleteThunk, update: updateThunk, create: createThunk
	}
	} = args;
	return function () {
		const dispatch = useDispatch<AppDispatch>();
		const { shownModal, current }: { shownModal?: DialogMode, current?: TEntity } = useSelector((state: RootState) => state[sliceName]) as unknown as TBaseState<TEntity>;

		const actionFunctions = {
			delete: deleteThunk && ((id: string) => dispatch(deleteThunk(id))),
			update: updateThunk && ((data: WithId<TEntityDTO>) => dispatch(updateThunk(data))),
			create: createThunk && ((data: TEntityDTO) => dispatch(createThunk(data)))
		};

		const openEditDialogFn = () => dispatch(slice.actions.setMode("edit"));
		const openInfoDialogFn = () => dispatch(slice.actions.setMode("info"));
		const closeDialogFn = () => dispatch(slice.actions.closeModal({}));

		const EntityFormDialog = (
			props: IFormDialogProps<TEntity, TEntityDTO> & { mode: DialogMode }
		) => <FormDialog<TEntity, TEntityDTO>
				{...props}
				onCloseAction={closeDialogFn}
				fields={formDialogFields(current)}
				entityName={entityName}
				relatedEntities={relatedEntities}
			/>;
		
		const EntityEditDialog = (props: IFormDialogProps<TEntity, WithId<TEntityDTO>>
		) => <EntityFormDialog {...props} mode={"edit"} />;
		const EntityAddDialog = (props: IFormDialogProps<TEntity, WithId<TEntityDTO>>
			) => <EntityFormDialog {...props} mode={"add"} />;

		const shownModalDict = {
			"info": <InfoDialog<TEntity> title={title?.info ?? `${_.upperFirst(entityName)} info`} current={current} onCloseAction={closeDialogFn} deleteFn={actionFunctions.delete} openEditDialog={openEditDialogFn} fields={infoDialogFields(current)} entityName={entityName} />,
			"edit": actionFunctions.update && <EntityEditDialog title={title?.edit ?? `Edit ${entityName}`} action={actionFunctions.update} current={current} goBackFn={openInfoDialogFn}/>,
			"add": actionFunctions.create && <EntityAddDialog title={ title?.add ?? `Add ${entityName}` } action={actionFunctions.create} current={current} />,
		};

		return shownModal ? shownModalDict[shownModal] : <></>;
	}
}