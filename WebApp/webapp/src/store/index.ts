import { configureStore, combineReducers } from "@reduxjs/toolkit";
import notificationSlice from "./notification.slice";
import userSlice from "./user.slice";

const rootReducer = combineReducers({
	notification: notificationSlice.reducer,
	user: userSlice.reducer
});

export const store = configureStore({
	reducer: rootReducer
});
export type AppDispatch = typeof store.dispatch;