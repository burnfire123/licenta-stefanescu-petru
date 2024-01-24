import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { AsyncThunkConfig, GetThunkAPI } from "@reduxjs/toolkit/dist/createAsyncThunk";
import { AxiosError } from "axios";
import { RootState } from ".";
import { DialogMode } from "../components/PublicationDialog/IDialogProps";
import { Publication, PublicationDTO } from "../models/Publication";
import PublicationService from "../services/publication/PublicationService";
import notificationSlice from "./notification.slice";

const statusCodeToMessage = new Map([
	[404, "Not found!"],
	[409, "The provided data isn't valid!"],
	[403, "You're not authorized to do this action!"]
]);

function errorHandler(err: Error, thunkAPI: GetThunkAPI<AsyncThunkConfig>) {
	const { response: { status } } = err as AxiosError;
	const message = statusCodeToMessage.get(status) || "An unknown error has happened!";
	thunkAPI.dispatch(notificationSlice.actions.displayError(message));
	throw err;
}

function succesHandler<T>(data: T, thunkAPI: GetThunkAPI<AsyncThunkConfig>) {
	thunkAPI.dispatch(notificationSlice.actions.displaySuccess("Action has been done successfully!"));
	return data;
}

export const getAllPublicationsThunk = createAsyncThunk("publication/getAll", async (_data: unknown, thunkAPI) => {
	const { userToken } = (thunkAPI.getState() as RootState).user;
	const all = await PublicationService.getAll(userToken!).catch(err => errorHandler(err, thunkAPI));
	return all;
});

export const findPublicationByIdAndOpenInfoModalThunk = createAsyncThunk("publication/findById", async (id: string, thunkAPI) => {
	const { userToken } = (thunkAPI.getState() as RootState).user;
	const result = await PublicationService.findById(userToken!, id).catch(err => errorHandler(err, thunkAPI)); 
	return result;
});

export const deletePublicationThunk = createAsyncThunk("publication/delete", async (id: string, thunkAPI) => {
	const { userToken } = (thunkAPI.getState() as RootState).user;
	const deleted = await PublicationService
		.delete(userToken!, id)
		.then(result => succesHandler(result, thunkAPI))
		.catch(err => errorHandler(err, thunkAPI));
	return deleted;
});

export const updatePublicationThunk = createAsyncThunk("publication/update", async (data: PublicationDTO, thunkAPI) => {
	const { userToken } = (thunkAPI.getState() as RootState).user;
	const { _id } = (thunkAPI.getState() as RootState).publication.current!;
	const updated = await PublicationService
		.update(userToken!, _id, data)
		.then(result => succesHandler(result, thunkAPI))
		.catch(err => errorHandler(err, thunkAPI));
	return updated;
});

export const createPublicationThunk = createAsyncThunk("publication/create", async (data: PublicationDTO, thunkAPI) => {
	const { userToken } = (thunkAPI.getState() as RootState).user;
	const created = await PublicationService
		.create(userToken!, data)
		.then(result => succesHandler(result, thunkAPI))
		.catch(err => errorHandler(err, thunkAPI));
	return created;
});

const initialState: {
	all: Array<Publication>,
	current?: Publication,
	shownModal?: DialogMode
} = {
	all: [],
	current: undefined,
	shownModal: undefined
};

const publicationSlice = createSlice({
	name: "publication",
	initialState,
	reducers: {
		closeModal: state => {
			state.current = undefined;
			state.shownModal = undefined;
		},
		setMode: (state, action: { payload: DialogMode }) => {
			state.shownModal = action.payload;
		},
	},
	extraReducers(builder) {
		builder
			.addCase(getAllPublicationsThunk.fulfilled, (state, action) => {
				state.all = action.payload!;
			})
			.addCase(findPublicationByIdAndOpenInfoModalThunk.fulfilled, (state, action) => {
				state.current = action.payload!;
				state.shownModal = "info";
			}).addCase(deletePublicationThunk.fulfilled, (state, action) => {
				state.current = undefined;
				state.all = state.all.filter(publication => publication._id !== action.payload!._id);
				state.shownModal = undefined;
			}).addCase(updatePublicationThunk.fulfilled, (state, action) => {
				state.current = undefined;
				state.all = state.all.map(publication => {
					if (publication._id !== action.payload!._id) {
						return publication;
					}
					return action.payload!;
				});
				state.shownModal = undefined;
			}).addCase(createPublicationThunk.fulfilled, (state, action) => {
				state.current = undefined;
				state.all = [...state.all, action.payload!];
				state.shownModal = undefined;
			});
	},
});

export default publicationSlice;