import { useDispatch } from "react-redux";
import { AppDispatch } from "../../store";
import { getAllPublicationsThunk } from "../../store/publication.slice";

export function PublicationsPage() {
	const dispatch = useDispatch<AppDispatch>();
	dispatch(getAllPublicationsThunk(null));
	return <>Publications</>;
}