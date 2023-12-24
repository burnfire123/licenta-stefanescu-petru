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

const publicationSlice = createSlice({
	name: "publication",
	initialState: {
		all: <Publication[]>[]
	},
	reducers: {},
	extraReducers(builder) {
		builder.addCase(getAllPublicationsThunk.fulfilled, (state, action) => {
			state.all = action.payload!;
		});
	},
});

export default publicationSlice;