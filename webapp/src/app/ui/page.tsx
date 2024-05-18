"use client";
import { AddIcon, DeleteIcon, EditIcon, SearchIcon } from "@chakra-ui/icons";
import {
  Button,
  Flex,
  Grid,
  Input,
  Select,
  Spinner,
  Switch,
  Text,
  useToast,
} from "@chakra-ui/react";

export default function UiPage() {
  const toast = useToast();
  return (
    <Grid
      padding={"16px"}
      gap={"4px"}
      templateColumns={"1fr 1fr 1fr 1fr 1fr"}
      alignItems={"center"}
    >
      <Button>Button label</Button>
      <Button>
        <Spinner />
      </Button>
      <Button variant={"red"}>Cancel</Button>
      <Button leftIcon={<AddIcon />}>Create</Button>
      <Button leftIcon={<EditIcon />}>Update</Button>
      <Button leftIcon={<DeleteIcon />}>Delete</Button>
      <Button leftIcon={<SearchIcon />}>Search</Button>
      <Button
        onClick={() =>
          toast({
            title: "Success message",
            description: "This is a success message",
            isClosable: true,
            position: "top",
          })
        }
      >
        Open toast
      </Button>
      <Input placeholder="Placeholder" />
      <Select placeholder="Pick one option">
        <option>Test1</option>
        <option>Test2</option>
      </Select>
      <Switch />
      <Flex flexDir="column" gridColumn={"span 2"}>
        <Text variant="heading"> This is a heading</Text>
        <Text variant="subheading"> This is a subheading</Text>
        <Text variant="section"> This is a section</Text>
        <Text variant="subsection"> This is a subsection</Text>
        <Text variant="content"> This is a content</Text>
      </Flex>
    </Grid>
  );
}
