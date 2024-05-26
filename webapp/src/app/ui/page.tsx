"use client";
import { AddIcon, DeleteIcon, EditIcon, SearchIcon } from "@chakra-ui/icons";
import {
  Button,
  Flex,
  Grid,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Select,
  Spinner,
  Stack,
  Switch,
  Text,
  Textarea,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import { CrawlerStatusComponent } from "../sections/CrawlerStatusComponent";
import { LearnerStatusComponent } from "../sections/LearnerStatusComponent";

export default function UiPage() {
  const toast = useToast();
  const dialogDisclosure = useDisclosure();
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
      <Button onClick={() => dialogDisclosure.onOpen()}>
        <Text>Open dialog</Text>
      </Button>
      <Modal
        isOpen={dialogDisclosure.isOpen}
        onClose={dialogDisclosure.onClose}
      >
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            <Text variant="subheading" color="black">
              Dialog title
            </Text>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Text color="black">Here goes the dialog&#39;s body</Text>
          </ModalBody>
          <ModalFooter justifyContent={"space-between"}>
            <Button bg="red.500" _hover={{ bg: "red.600" }}>
              <Text>No</Text>
            </Button>
            <Button bg="green.500" _hover={{ bg: "green.600" }}>
              <Text>Yes</Text>
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
      <Input placeholder="Placeholder" />
      <Textarea placeholder="Placeholder" />
      <Select placeholder="Pick one option">
        <option>
          <Text>Option 1</Text>
        </option>
        <option>
          <Text>Option 2</Text>
        </option>
      </Select>
      <Switch />
      <Stack>
        <CrawlerStatusComponent />
        <CrawlerStatusComponent active={true} />
      </Stack>
      <Stack>
        <LearnerStatusComponent status={"offline"} />
        <LearnerStatusComponent status={"idle"} />
        <LearnerStatusComponent status={"waiting_train_data"} />
        <LearnerStatusComponent status={"training"} />
      </Stack>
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
