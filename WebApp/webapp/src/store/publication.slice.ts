import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { RootState } from ".";
import { DialogMode } from "../components/PublicationDialog/IDialogProps";
import { Publication } from "../models/Publication";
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

const initialState: {
	all: Array<Publication>,
	current?: Publication,
	shownModal?: DialogMode
} = {
	all: [],
	current: undefined,
	shownModal: "add"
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
				state.all = state.all.filter(publication => publication._id	!== action.payload!._id)
			});
	},
});

export default publicationSlice;