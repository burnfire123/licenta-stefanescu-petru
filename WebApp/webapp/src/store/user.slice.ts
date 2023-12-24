import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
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

const userSlice = createSlice({
	name: "user",
	initialState: {
		userToken: localStorage.getItem("token"),
	},
	reducers: {},
	extraReducers: builder => {
		builder.addCase(loginUserThunk.fulfilled, (state, action) => {
			state.userToken = action.payload!;
		});
	}
});
export default userSlice;
