import { useHistory } from "react-router-dom"

export function NotFoundPage() {
	const history = useHistory();
	return <>
		<h1>Not found!</h1>
		<p>Oh no! The page you're looking for, <b>{history.location.pathname}</b>, doesn't exist!</p>
	</>
}