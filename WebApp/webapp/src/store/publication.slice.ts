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

const publicationSlice = createSlice({
	name: "publication",
	initialState: {
		all: <Publication[]>[],
		current: {}
	},
	reducers: {},
	extraReducers(builder) {
		builder.addCase(getAllPublicationsThunk.fulfilled, (state, action) => {
			state.all = action.payload!;
		});
		builder.addCase(findPublicationByIdThunk.fulfilled, (state, action) => {
			state.current = action.payload!;
		});
	},
});

export default publicationSlice;