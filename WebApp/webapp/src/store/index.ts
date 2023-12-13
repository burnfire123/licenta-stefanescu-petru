import { configureStore, combineReducers } from "@reduxjs/toolkit";
import notificationSlice from "./notification.slice";

const rootReducer = combineReducers({
	notification: notificationSlice
});

export default configureStore({
	reducer: rootReducer
});
