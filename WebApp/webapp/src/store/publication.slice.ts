import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { RootState } from ".";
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

export const findPublicationByIdThunk = createAsyncThunk("publication/findById", async (id: string, thunkAPI) => {
	try {
		const { userToken } = (thunkAPI.getState() as RootState).user;
		const all = await PublicationService.findById(userToken!, id);
		return all;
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
	shownModal: "info" | "add" | "edit"
} = {
	all: [],
	current: undefined,
	shownModal: "info"
};

const publicationSlice = createSlice({
	name: "publication",
	initialState,
	reducers: {
		closeModal: state => {
			state.current = undefined;
		}
	},
	extraReducers(builder) {
		builder
			.addCase(getAllPublicationsThunk.fulfilled, (state, action) => {
				state.all = action.payload!;
			})
			.addCase(findPublicationByIdThunk.fulfilled, (state, action) => {
				state.current = action.payload!;
			}).addCase(deletePublicationThunk.fulfilled, (state, action) => {
				state.current = undefined;
				state.all = state.all.filter(publication => publication._id	!== action.payload!._id)
			});
	},
});

export default publicationSlice;