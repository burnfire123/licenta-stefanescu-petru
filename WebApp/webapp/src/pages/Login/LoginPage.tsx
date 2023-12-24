import { TextField, Typography, Paper, Box, Grid, Button } from "@mui/material"
import { useHistory } from "react-router-dom"
import { useState } from "react"
import _ from "lodash";
import { useDispatch } from "react-redux";
import notificationSlice from "../../store/notification.slice";
import { AppDispatch } from "../../store";
import { loginUserThunk } from "../../store/user.slice";

export function LoginPage() {
	const [username, setUsername] = useState<string>();
	const [usernameError, setUsernameError] = useState<string>();
	const [password, setPassword] = useState<string>();
	const [passwordError, setPasswordError] = useState<string>();
	const history = useHistory();
	const dispatch = useDispatch<AppDispatch>();
	function validateUsername() {
		return !_.isEmpty(username);
	}
	function validatePassword() {
		return !_.isEmpty(password);
	}
	function validate() {
		return validateUsername() && validatePassword();
	}
	function handleError() {
		setUsernameError(!validateUsername() ? "Username is required" : "");
		setPasswordError(!validatePassword() ? "Password is required": "");
		dispatch(notificationSlice.actions.displayError("Login error!"));
	}
	async function handleLogin() {
		if (!validate()) {
			handleError();
		} else {
			const { payload } = await dispatch(loginUserThunk({
				username: username!,
				password: password!
			}));
			if (payload) {
				localStorage.setItem("token", JSON.stringify(payload));
				history.push("/home");
			}
		}
	}
	return <Box>
		<Paper elevation={3} sx={{height: "90vh"}}>
			<Typography variant="h3">CTP Virtual</Typography>
			<Grid container spacing={2} direction={"column"}>
				<Grid item>
					<Typography variant="h5">Login</Typography>
				</Grid>
				<Grid item>
					<TextField error={!!usernameError} helperText={usernameError} onChange={e=>setUsername(e.target.value)} required label="Username"></TextField>
				</Grid>
				<Grid item>
					<TextField error={!!passwordError} helperText={passwordError} onChange={e=>setPassword(e.target.value)} required name="password" label="Password" type="password"></TextField>
				</Grid>
				<Grid item>
					<Button variant="contained" onClick={handleLogin}>Login</Button>
				</Grid>
			</Grid>
			</Paper>
  </Box>
}