"use client";
import { AddIcon, DeleteIcon, EditIcon, SearchIcon } from "@chakra-ui/icons";
import { Button, Grid, Input, Select } from "@chakra-ui/react";

export default function UiPage() {
	return <Grid padding={"16px"} gap={"4px"} templateColumns={"1fr 1fr 1fr 1fr 1fr"}>
		<Button>Button label</Button>
		<Button variant={"red"}>Cancel</Button>
		<Button leftIcon={<AddIcon/> }>Create</Button>
		<Button leftIcon={<EditIcon/> }>Update</Button>
		<Button leftIcon={<DeleteIcon/> }>Delete</Button>
		<Button leftIcon={<SearchIcon />}>Search</Button>
		<Input placeholder="Placeholder" />
		<Select placeholder="Pick one option">
			<option>Test1</option>
			<option>Test2</option>
		</Select>
	</Grid>;
}