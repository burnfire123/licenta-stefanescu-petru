import { createSlice, PayloadAction } from "@reduxjs/toolkit";

function createDisplaySnackbarActionBySeverity(severity) {
	return (state, action: PayloadAction<string>) => {
		const { payload } = action;
		state.open = true;
		state.message = payload;
		state.severity = severity;
	};
}

const notificationSlice = createSlice({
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

export default notificationSlice;
