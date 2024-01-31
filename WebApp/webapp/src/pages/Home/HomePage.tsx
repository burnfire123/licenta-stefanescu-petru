import { useEffect } from "react";
import { useDispatch } from "react-redux"
import { AppDispatch } from "../../store"
import menuSlice from "../../store/menu.slice";

export function HomePage() {
	const dispatch = useDispatch<AppDispatch>();
	useEffect(function () {
		dispatch(menuSlice.actions.setPageName("home"));
	}, [dispatch]);
	return <>Home</>
}
