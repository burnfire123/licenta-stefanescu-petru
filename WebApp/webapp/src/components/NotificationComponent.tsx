import { useDispatch, useSelector } from "react-redux";
import { Snackbar, Alert, Slide } from "@mui/material";
import notificationSlice from "../store/notification.slice";
import { AppDispatch } from "../store";

function SnackbarTransition(props) {
	return <Slide {...props} direction="down" />;
}

export function NotificationComponent() {
	const { open, message, severity } = useSelector((state: any) => state.notification);
	const dispatch = useDispatch<AppDispatch>();
	const onClose = () => dispatch(notificationSlice.actions.close());
	return <Snackbar
		open={open}
		onClose={onClose}
		autoHideDuration={5000}
		anchorOrigin={{
			horizontal: "center",
			vertical: "top",
		}}
		TransitionComponent={SnackbarTransition}
	>
		<Alert onClose={onClose} severity={severity}>{message}</Alert>
	</Snackbar>;
}