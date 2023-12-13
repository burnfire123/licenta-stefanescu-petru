import { configureStore, combineReducers } from "@reduxjs/toolkit";
import notificationSlice from "./notification.slice";

const rootReducer = combineReducers({
	notification: notificationSlice.reducer
});

export const store = configureStore({
	reducer: rootReducer
});
export type AppDispatch = typeof store.dispatch;