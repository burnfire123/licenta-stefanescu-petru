import { createSlice } from "@reduxjs/toolkit";

function createDisplaySnackbarActionBySeverity(severity) {
	return (state, action) => {
		const { payload } = action;
		state.open = true;
		state.message = payload.message;
		state.severity = severity;
	};
}

const notificationReducer = createSlice({
	name: "notification",
	initialState: {
		message: "",
		severity: "info",
		open: false,
	},
	reducers: {
		close: state => {
			state.open = false;
		},
		displayInfo: createDisplaySnackbarActionBySeverity("info"),
		displayError: createDisplaySnackbarActionBySeverity("error"),
		displaySuccess: createDisplaySnackbarActionBySeverity("success")
	}
});

export default notificationReducer.reducer;