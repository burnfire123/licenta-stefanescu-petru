import { configureStore, combineReducers } from "@reduxjs/toolkit";
import menuSlice from "./menu.slice";
import notificationSlice from "./notification.slice";
import publicationSlice from "./publication.slice";
import userSlice from "./user.slice";

const rootReducer = combineReducers({
	notification: notificationSlice.reducer,
	user: userSlice.reducer,
	menu: menuSlice.reducer,
	publication: publicationSlice.reducer
});

export const store = configureStore({
	reducer: rootReducer
});
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof rootReducer>;