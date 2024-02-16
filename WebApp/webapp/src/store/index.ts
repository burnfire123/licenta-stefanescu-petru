import { configureStore, combineReducers } from "@reduxjs/toolkit";
import menuSlice from "./menu.slice";
import notificationSlice from "./notification.slice";
import publicationSlice from "./publication.slice";
import userSlice from "./user.slice";
import crawlerSlice from "./crawler.slice"
import learnerSlice from "./learner.slice"
import articleSlice from "./article.slice";

const rootReducer = combineReducers({
	notification: notificationSlice.reducer,
	user: userSlice.reducer,
	menu: menuSlice.reducer,
	publication: publicationSlice.reducer,
	crawler: crawlerSlice.reducer,
	learner: learnerSlice.reducer,
	article: articleSlice.reducer,
});

export const store = configureStore({
	reducer: rootReducer
});
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof rootReducer>;