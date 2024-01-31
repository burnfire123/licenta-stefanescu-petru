import { createSlice } from "@reduxjs/toolkit";

const menuSlice = createSlice({
	name: "menu",
	initialState: {
		open: false,
		pageName: "Home"
	},
	reducers: {
		openMenu: (state) => {
			state.open = true;
		},
		closeMenu: (state) => {
			state.open = false;
		},
		setPageName: (state, action: { payload: string }) => {
			state.pageName = action.payload;
		}
	}
});
export default menuSlice;