import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from ".";
import { User } from "../models/User";
import UserService from "../services/user/UserService";
import notificationSlice from "./notification.slice";

export const loginUserThunk = createAsyncThunk < string | undefined, { username: string, password: string }, { rejectValue: string }>("user/login", async (data: { username: string, password: string }, thunkAPI) => {
	const { username, password } = data;
	try {
		const token = await UserService.login(username, password);
		thunkAPI.dispatch(notificationSlice.actions.displaySuccess("Welcome!"));
		return token;
	} catch (ex) {
		thunkAPI.dispatch(notificationSlice.actions.displayError("Login error!"));
	}
});

export const getCurrentUserThunk = createAsyncThunk("user/getCurrentUser", async (_data: unknown, thunkAPI) => {
	const { userToken } = (thunkAPI.getState() as RootState).user;
	const user = await UserService.getCurrentUser(userToken!);
	return user;
});

type TInitialState = {
	userToken?: string;
	currentUser?: User;
}

const initialState: TInitialState = {
	userToken: localStorage.getItem("token") || "",
	currentUser: undefined
}

const userSlice = createSlice({
	name: "user",
	initialState,
	reducers: {},
	extraReducers: builder => {
		builder.addCase(loginUserThunk.fulfilled, (state, action) => {
			state.userToken = action.payload!;
		});
		builder.addCase(getCurrentUserThunk.fulfilled, (state, action: PayloadAction<User>) => {
			state.currentUser = action.payload;
		});
	}
});
export default userSlice;
