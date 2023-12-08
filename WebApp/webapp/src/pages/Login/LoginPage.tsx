import { TextField, Typography, Paper, Box, Grid, Button } from "@mui/material"
export function LoginPage() {
	return <Box>
		<Paper elevation={3} sx={{height: "90vh"}}>
			<Typography variant="h3">CTP Virtual</Typography>
			<Grid container spacing={2} direction={"column"}>
				<Grid item>
					<Typography variant="h5">Login</Typography>
				</Grid>
				<Grid item>
					<TextField label="Username"></TextField>
				</Grid>
				<Grid item>
					<TextField name="password" label="Password" type="password"></TextField>
				</Grid>
				<Grid item>
					<Button variant="contained">Login</Button>
				</Grid>
			</Grid>
			</Paper>
  </Box>
}