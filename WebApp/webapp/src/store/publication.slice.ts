import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { RootState } from ".";
import { DialogMode } from "../components/PublicationDialog/IDialogProps";
import { Publication, PublicationDTO } from "../models/Publication";
import PublicationService from "../services/publication/PublicationService";

export const getAllPublicationsThunk = createAsyncThunk("publication/getAll", async (_data: unknown, thunkAPI) => {
	try {
		const { userToken } = (thunkAPI.getState() as RootState).user;
		const all = await PublicationService.getAll(userToken!);
		return all;
	} catch (err) {
		thunkAPI.rejectWithValue(err);
	}
});

export const findPublicationByIdAndOpenInfoModalThunk = createAsyncThunk("publication/findById", async (id: string, thunkAPI) => {
	try {
		const { userToken } = (thunkAPI.getState() as RootState).user;
		const result = await PublicationService.findById(userToken!, id); 
		return result;
	} catch (err) {
		thunkAPI.rejectWithValue(err);
	}
});

export const deletePublicationThunk = createAsyncThunk("publication/delete", async (id: string, thunkAPI) => {
	try {
		const { userToken } = (thunkAPI.getState() as RootState).user;
		const deleted = await PublicationService.delete(userToken!, id);
		return deleted;
	} catch (err) {
		thunkAPI.rejectWithValue(err);
	}
});

export const updatePublicationThunk = createAsyncThunk("publication/update", async (data: PublicationDTO, thunkAPI) => {
	try {
		const { userToken } = (thunkAPI.getState() as RootState).user;
		const { _id } = (thunkAPI.getState() as RootState).publication.current!;
		const updated = await PublicationService.update(userToken!, _id, data);
		return updated;
	} catch (err) {
		thunkAPI.rejectWithValue(err);
	}
});

export const createPublicationThunk = createAsyncThunk("publication/create", async (data: PublicationDTO, thunkAPI) => {
	try {
		const { userToken } = (thunkAPI.getState() as RootState).user;
		const created = await PublicationService.create(userToken!, data);
		return created;
	} catch (err) {
		thunkAPI.rejectWithValue(err);
	}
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