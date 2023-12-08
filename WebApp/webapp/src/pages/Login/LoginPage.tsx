import { TextField, Typography, Paper, Box, Grid, Button } from "@mui/material"
import { useState } from "react"
import _ from "lodash";
export function LoginPage() {
	const [username, setUsername] = useState<string>();
	const [password, setPassword] = useState<string>();
	function validateUsername() {
		return _.isUndefined(username) || !_.isEmpty(username);
	}
	function validatePassword() {
		return _.isUndefined(password) || !_.isEmpty(password);
	}
	console.log(username, password);
	return <Box>
		<Paper elevation={3} sx={{height: "90vh"}}>
			<Typography variant="h3">CTP Virtual</Typography>
			<Grid container spacing={2} direction={"column"}>
				<Grid item>
					<Typography variant="h5">Login</Typography>
				</Grid>
				<Grid item>
					<TextField error={!validateUsername()} onChange={e=>setUsername(e.target.value)} required label="Username"></TextField>
				</Grid>
				<Grid item>
					<TextField error={!validatePassword()} onChange={e=>setPassword(e.target.value)} required name="password" label="Password" type="password"></TextField>
				</Grid>
				<Grid item>
					<Button variant="contained">Login</Button>
				</Grid>
			</Grid>
			</Paper>
  </Box>
}