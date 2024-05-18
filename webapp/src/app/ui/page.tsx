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
      <Button>
        <Text>Button label</Text>
      </Button>
      <Button>
        <Text>
          <Spinner />
        </Text>
      </Button>
      <Button variant={"red"}>
        <Text>Cancel</Text>
      </Button>
      <Button leftIcon={<AddIcon color="white" />}>
        <Text>Create</Text>
      </Button>
      <Button leftIcon={<EditIcon color="white" />}>
        <Text>Update</Text>
      </Button>
      <Button leftIcon={<DeleteIcon color="white" />}>
        <Text>Delete</Text>
      </Button>
      <Button leftIcon={<SearchIcon color="white" />}>
        <Text>Search</Text>
      </Button>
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
        <Text>Open toast</Text>
      </Button>
      <Input placeholder="Placeholder" />
      <Select placeholder="Pick one option">
        <option>
          <Text>Option 1</Text>
        </option>
        <option>
          <Text>Option 2</Text>
        </option>
      </Select>
      <Switch />
      <Flex flexDir="column" gridColumn={"span 2"} bg="green.500">
        <Text variant="heading"> This is a heading</Text>
        <Text variant="subheading"> This is a subheading</Text>
        <Text variant="section"> This is a section</Text>
        <Text variant="subsection"> This is a subsection</Text>
        <Text variant="content"> This is a content</Text>
      </Flex>
    </Grid>
  );
}
