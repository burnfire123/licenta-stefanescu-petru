import { createSlice, Draft, PayloadAction, Slice,AsyncThunk, createAsyncThunk } from "@reduxjs/toolkit";
import { AsyncThunkConfig, GetThunkAPI } from "@reduxjs/toolkit/dist/createAsyncThunk";
import { AxiosError } from "axios";
import { RootState } from ".";
import { DialogMode } from "../components/EntityDialog/IDialogProps";
import { Id, WithId } from "../models/WithId";
import notificationSlice from "./notification.slice";

const statusCodeToMessage = new Map([
	[404, "Not found!"],
	[409, "The provided data isn't valid!"],
	[403, "You're not authorized to do this action!"]
]);

export type TBaseState<TEntity> = {
	all: Array<WithId<TEntity>>,
	current?: TEntity,
	shownModal?: DialogMode
}

export type TBaseReducers<TState> = {
	closeModal(state: TState): void,
	setMode(state: TState, action: PayloadAction<DialogMode>): void
};

export type ThunksObject<TEntity, TEntityDTO> = {
	create?: AsyncThunk<TEntity, TEntityDTO, AsyncThunkConfig>,
	update?: AsyncThunk<TEntity, WithId<TEntityDTO>, AsyncThunkConfig>,
	delete?: AsyncThunk<TEntity, string, AsyncThunkConfig>,
	findById?: AsyncThunk<TEntity, string, AsyncThunkConfig>,
	getAll?: AsyncThunk<TEntity[], void, AsyncThunkConfig>
};

type Action<TState, TArg> = {
	actionFunction(userToken: string, data: TArg): Promise<unknown>,
	showSuccess: boolean,
	showError: boolean,
	updateStateFunction(state: Draft<TState>, action: PayloadAction): void;
};

function errorHandler(err: Error, thunkAPI: GetThunkAPI<AsyncThunkConfig>) {
	const { response: { status } } = err as AxiosError;
	const message = statusCodeToMessage.get(status) || "An unknown error has happened!";
	thunkAPI.dispatch(notificationSlice.actions.displayError(message));
	throw err;
}

function successHandler<T>(data: T, thunkAPI: GetThunkAPI<AsyncThunkConfig>) {
	thunkAPI.dispatch(notificationSlice.actions.displaySuccess("Action has been done successfully!"));
	return data;
}

/**
 * Creates a thunk that has obeys app convention (acquiring user token, showing notifications)
 * @param prefix thunk's prefix
 * @param action the function that will serve as payload creator
 * @param options options for the created thunk. showError - shows an error notification on action failure. showSuccess - shows a success notification
 * @returns the created async thunk
 */
function createCustomThunk<TArg, ReturnType>(prefix: string, action: (userToken: string, data: TArg) => Promise<ReturnType>, options: {
	showSuccess: boolean,
	showError: boolean
}) {
	const { showError, showSuccess } = options;
	return createAsyncThunk(prefix, async (data: TArg, thunkAPI) => {
		const { userToken } = (thunkAPI.getState() as RootState).user;
		try {
			const result = await action(userToken!, data);
			if (showSuccess) {
				successHandler(result, thunkAPI);
			}
			return result;
		} catch (err: any) {
			if (showError) {
				errorHandler(err, thunkAPI);
			}
			throw err;
		}
	});
}

/**
 * 
 * @param args 
 * @template TEntity
 * @template TEntityDTO
 * @template TState
 * @returns 
 */
export function sliceFactory<
	TEntity extends Id,
	TEntityDTO,
	TState extends TBaseState<TEntity>,
	TReducers extends TBaseReducers<TState>
>(args: {
	entityName: string,
	defaultActions?: {
		create?: (userToken: string, data: TEntityDTO) => Promise<TEntity>,
		update?: (userToken: string, data: WithId<TEntityDTO>) => Promise<TEntity>,
		findById?: (userToken: string, data: string) => Promise<TEntity>,
		getAll?: (userToken: string) => Promise<TEntity[]>,
		delete?: (userToken: string, data: string) => Promise<TEntity>
	},
	otherActions?: Map<string, Action<TState, unknown>>,
	initialState?: TState,
	reducers?: TReducers
}): {
		slice: Slice<TState>,
		thunks: ThunksObject<TEntity, TEntityDTO>
} {
	const { entityName, defaultActions = {}, otherActions, initialState = {
		all: Array<TEntity>, // List of entities is empty
		current: undefined, // No entity selected
		shownModal: undefined // No dialog shown
	} as unknown as TState, reducers = {} } = args;
	const { create: createFn, update: updateFn, delete: deleteFn, findById: findByIdFn, getAll: getAllFn } = defaultActions;
	// Thunks for default actions

	const thunks: ThunksObject<TEntity, TEntityDTO> = {
		create: createFn && createCustomThunk(`${entityName}/create`, createFn, { showSuccess: true, showError: true }),
		update: updateFn && createCustomThunk(`${entityName}/update`, updateFn, { showSuccess: true, showError: true }),
		delete: deleteFn && createCustomThunk(`${entityName}/delete`, deleteFn, { showSuccess: true, showError: true }),
		findById: findByIdFn && createCustomThunk(`${entityName}/findById`, findByIdFn, { showSuccess: false, showError: true }),
		getAll: getAllFn && createCustomThunk(`${entityName}/getAll`, getAllFn, { showSuccess: false, showError: true })
	};
	// Thunks for other actions
	// if (otherActions) {
	// 	for (const action of otherActions) {
	// 		const [name, { showError, showSuccess, actionFunction }] = action;
	// 		const createdThunk = createCustomThunk(`${entityName}/${name}`, actionFunction, {
	// 			showError, showSuccess
	// 		});
	// 		thunks[name] = createdThunk;
	// 	}
	// }
	const createdSlice = createSlice({
		name: entityName,
		initialState,
		reducers: {
			...reducers,
			closeModal: state => {
				state.current = undefined;
				state.shownModal = undefined;
			},
			setMode: (state, action: { payload: DialogMode }) => {
				state.shownModal = action.payload;
			},
		},
		extraReducers(builder) {
			createFn && builder.addCase(thunks.create!.fulfilled, (state, action) => {
				state.current = undefined;
				state.all = [...state.all, action.payload!];
				state.shownModal = undefined;
			});
			updateFn && builder.addCase(thunks.update!.fulfilled, (state, action) => {
				state.current = undefined;
				state.all = state.all.map(entity => {
					if (entity._id !== action.payload!._id) {
						return entity;
					}
					return action.payload!;
				});
				state.shownModal = undefined;
			});
			deleteFn && builder.addCase(thunks.delete!.fulfilled, (state, action) => {
				state.current = undefined;
				state.all = state.all.filter(entity => entity._id !== action.payload!._id);
				state.shownModal = undefined;
			});
			findByIdFn && builder.addCase(thunks.findById!.fulfilled, (state, action) => {
				state.current = action.payload!;
				state.shownModal = "info";
			});
			getAllFn && builder.addCase(thunks.getAll!.fulfilled, (state, action) => {
				state.all = action.payload!;
			});
			// if (otherActions) {
			// 	for (const nameThunk of Object.entries(thunks)) {
			// 		const [name, thunk] = nameThunk;
			// 		const { updateStateFunction } = otherActions.get(name)!;
			// 		builder.addCase(thunk!.fulfilled, (state, action) => {
			// 			updateStateFunction(state, action);
			// 		});
			// 	}
			// }
		},
	});
	return {
		slice: createdSlice,
		thunks
	};
}