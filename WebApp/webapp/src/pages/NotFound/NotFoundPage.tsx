import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useHistory } from "react-router-dom"
import { AppDispatch } from "../../store";
import menuSlice from "../../store/menu.slice";

export function NotFoundPage() {
	const history = useHistory();
	const dispatch = useDispatch<AppDispatch>();
	useEffect(function () {
		dispatch(menuSlice.actions.setPageName("Not found"));
	}, [dispatch]);
	return <>
		<h1>Not found!</h1>
		<p>Oh no! The page you're looking for, <b>{history.location.pathname}</b>, doesn't exist!</p>
	</>
}